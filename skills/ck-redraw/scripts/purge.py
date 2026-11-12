"""Plan/apply an exact-path, local-only git filter-branch image purge."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shlex
import shutil
import subprocess
import sys

from workflow import dump, inventory, local


def git(root, *args, data=None):
    return subprocess.check_output(['git', '-C', str(root), *args], input=data, stderr=subprocess.PIPE)


def refs(root):
    return dict(line.split() for line in git(root, 'for-each-ref', '--format=%(refname) %(objectname)').decode().splitlines())


def tree(root, ref):
    result = []
    for entry in git(root, 'ls-tree', '-r', '-z', '--full-tree', ref).split(b'\0'):
        if entry:
            metadata, path = entry.split(b'\t', 1)
            mode, kind, oid = metadata.decode().split()
            result.append((mode, kind, oid, os.fsdecode(path)))
    return result


def outside_digest(root, ref, removed):
    return hashlib.sha256(json.dumps([e for e in tree(root, ref) if e[3] not in removed], ensure_ascii=False).encode()).hexdigest()


def make_plan(root, manifest, rewrite_local_remote_tracking=False):
    old = sorted(set(manifest.get('original_paths', [])))
    for path in old:
        if Path(path).is_absolute() or local(root, path).relative_to(root).as_posix() != path:
            raise ValueError('Original path must be a canonical repository-relative file: ' + path)
        if (root / path).is_dir():
            raise ValueError('Use exact image file paths, not directories: ' + path)
    current_refs = refs(root)
    allowed_prefixes = ('refs/heads/', 'refs/tags/')
    if rewrite_local_remote_tracking:
        allowed_prefixes += ('refs/remotes/',)
    if not current_refs or any(not r.startswith(allowed_prefixes) for r in current_refs):
        raise ValueError('Inspect non-branch/tag refs before rewriting; no --force fallback')
    objects, target_blobs = {}, set()
    for commit in git(root, 'rev-list', '--all').decode().splitlines():
        for mode, kind, oid, path in tree(root, commit):
            if kind != 'blob':
                continue
            objects.setdefault(oid, set()).add(path)
            if path in old:
                target_blobs.add(oid)
    aliases = sorted({p for oid in target_blobs for p in objects[oid] if p not in old})
    if aliases:
        raise ValueError('Shared image blobs or historical aliases outside the exact purge paths: ' + json.dumps(aliases, ensure_ascii=False))
    consumers = []
    for name in git(root, 'ls-files', '-z', '--', '*.md').split(b'\0'):
        if not name:
            continue
        path = os.fsdecode(name)
        if path == manifest['book'] or not (root / path).is_file():
            continue
        if any(i.get('old_local_path') in old for i in inventory(root, path)['items']):
            consumers.append(path)
    if consumers:
        raise ValueError('Shared original paths are still used by other Markdown: ' + json.dumps(consumers, ensure_ascii=False))
    run_id = manifest['run_id']
    if run_id in {'.', '..'} or not re.fullmatch(r'[A-Za-z0-9_.-]{1,80}', run_id):
        raise ValueError('Invalid run_id')
    return {'schema': 1, 'repo': str(root), 'book': manifest['book'], 'run_id': run_id,
            'original_paths': old, 'original_blob_ids': sorted(target_blobs),
            'owned_tracked_paths': manifest.get('owned_tracked_paths', [manifest['book']]),
            'local_remote_tracking_refs': {r: oid for r, oid in current_refs.items() if r.startswith('refs/remotes/')},
            'refs_before': current_refs,
            'outside_tree_digests': {r: outside_digest(root, r, set(old)) for r in current_refs}}


def apply(root, plan, audit_file):
    if plan['repo'] != str(root) or refs(root) != plan['refs_before']:
        raise ValueError('Repository or refs changed since planning; generate a new plan')
    if any(i.get('old_local_path') in plan['original_paths'] for i in inventory(root, plan['book'])['items']):
        raise ValueError('Book still references original images; finish link replacement before cleanup')
    if git(root, 'diff', '--cached', '--name-only').strip():
        raise ValueError('Index contains staged work; preserve it without resetting or stashing it')
    changed = [os.fsdecode(p) for p in git(root, 'diff', '--name-only', '-z').split(b'\0') if p]
    if set(changed) - set(plan['owned_tracked_paths']):
        raise ValueError('Unrelated dirty tracked work; do not restore/reset those files')
    worktrees = git(root, 'worktree', 'list', '--porcelain').decode().count('worktree ')
    if worktrees != 1:
        raise ValueError('Other worktrees need inspection before a shared-history rewrite')
    git_dir = Path(git(root, 'rev-parse', '--absolute-git-dir').decode().strip())
    for name in ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'rebase-merge', 'rebase-apply', 'index.lock']:
        if (git_dir / name).exists():
            raise ValueError('Git operation in progress: ' + name)
    unreachable = []
    for line in git(root, 'fsck', '--unreachable', '--no-reflogs').decode().splitlines():
        parts = line.split()
        if len(parts) == 3 and parts[0] == 'unreachable' and parts[2] not in plan['original_blob_ids']:
            if parts[1] != 'blob':
                raise ValueError('Pre-existing unreachable commit/tree needs manual protection before pruning: ' + line)
            unreachable.append(parts[2])
    for path in changed:
        if (root / path).is_symlink():
            raise ValueError('Inspect a modified symlink manually: ' + path)
    checkpoint = git_dir / 'redraw-checkpoints' / plan['run_id']
    lock = git_dir / 'redraw-cleanup.lock'
    if checkpoint.exists() or lock.exists():
        raise ValueError('Existing cleanup checkpoint/lock: inspect recovery instructions; do not rerun blindly')
    with lock.open('x', encoding='utf8') as handle:
        handle.write(plan['run_id'])
    checkpoint.mkdir(parents=True, mode=0o700)
    checkpoint.chmod(0o700)
    dump(checkpoint / 'plan.json', plan)
    snapshot = {}
    for at, path in enumerate(changed):
        target = local(root, path)
        if target.is_symlink():
            raise ValueError('Inspect a modified symlink manually: ' + path)
        record = {'exists': target.exists()}
        if record['exists']:
            backup = checkpoint / f'work-{at}'
            backup.write_bytes(target.read_bytes())
            record.update(backup=backup.name, mode=target.stat().st_mode & 0o777,
                          sha256=hashlib.sha256(backup.read_bytes()).hexdigest())
        snapshot[path] = record
    dump(checkpoint / 'working-files.json', snapshot)
    for oid in unreachable:
        (checkpoint / ('blob-' + oid)).write_bytes(git(root, 'cat-file', 'blob', oid))
    dump(checkpoint / 'state.json', {'phase': 'prepared', 'unrelated_blobs': unreachable})
    if changed:
        git(root, 'restore', '--source=HEAD', '--worktree', '--', *changed)
    try:
        if plan['original_blob_ids']:
            targets = checkpoint / 'paths.nul'
            targets.write_bytes(b''.join(os.fsencode(':(literal)' + p) + b'\0' for p in plan['original_paths']))
            command = 'git rm -q --cached --ignore-unmatch --pathspec-from-file=' + shlex.quote(str(targets)) + ' --pathspec-file-nul'
            with (checkpoint / 'filter.log').open('wb') as log:
                subprocess.run(['git', '-C', str(root), 'filter-branch', '--index-filter', command,
                                '--prune-empty', '--tag-name-filter', 'cat', '--', '--all'],
                               env=dict(os.environ, FILTER_BRANCH_SQUELCH_WARNING='1'), stdout=log, stderr=log, check=True)
        dump(checkpoint / 'state.json', {'phase': 'rewritten', 'unrelated_blobs': unreachable, 'refs_after': refs(root)})
    finally:
        for path, record in snapshot.items():
            target = local(root, path)
            if record['exists']:
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes((checkpoint / record['backup']).read_bytes())
                target.chmod(record['mode'])
                if hashlib.sha256(target.read_bytes()).hexdigest() != record['sha256']:
                    raise ValueError('Failed to restore own work: ' + path)
            else:
                target.unlink(missing_ok=True)
    for ref, expected in plan['outside_tree_digests'].items():
        if outside_digest(root, ref, set(plan['original_paths'])) != expected:
            raise ValueError('Unexpected changes outside original images: ' + ref)
    for line in git(root, 'for-each-ref', '--format=%(refname) %(objectname)', 'refs/original/').decode().splitlines():
        ref, oid = line.split()
        git(root, 'update-ref', '-d', ref, oid)
    if plan['original_blob_ids']:
        git(root, 'reflog', 'expire', '--expire=now', '--all')
        git(root, 'gc', '--prune=now')
    for oid in unreachable:
        restored = git(root, 'hash-object', '-w', '--stdin', data=(checkpoint / ('blob-' + oid)).read_bytes()).decode().strip()
        if restored != oid:
            raise ValueError('Failed to preserve unrelated unreachable object')
    remaining = [oid for oid in plan['original_blob_ids'] if subprocess.run(
        ['git', '-C', str(root), 'cat-file', '-e', oid], capture_output=True).returncode == 0]
    history = git(root, 'log', '--all', '--format=%H', '--', *plan['original_paths']).strip() if plan['original_paths'] else b''
    if remaining or history:
        raise ValueError('Original image objects/history remain; retain checkpoint for recovery')
    audit = {'schema': 1, 'book': plan['book'], 'run_id': plan['run_id'], 'tool': 'git filter-branch',
             'original_paths': plan['original_paths'], 'original_blob_ids': plan['original_blob_ids'],
             'original_paths_remaining': 0, 'original_blobs_remaining': 0,
             'unrelated_unreachable_blobs_preserved': unreachable, 'outside_tree_content_preserved': True,
             'refs_before': plan['refs_before'], 'refs_after': refs(root),
             'local_remote_tracking_refs': plan.get('local_remote_tracking_refs', {}), 'remote_push_performed': False}
    dump(audit_file, audit)
    shutil.rmtree(checkpoint)
    lock.unlink()
    return audit


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, default=Path.cwd())
    parser.add_argument('command', choices=['plan', 'apply'])
    parser.add_argument('--manifest')
    parser.add_argument('--output')
    parser.add_argument('--plan')
    parser.add_argument('--audit')
    parser.add_argument('--rewrite-local-remote-tracking', action='store_true',
                        help='After inspecting local tracking refs, include them in the local rewrite; never fetches or pushes')
    args = parser.parse_args()
    root = args.repo.resolve()
    if args.command == 'plan':
        result = make_plan(root, json.loads(local(root, args.manifest).read_text()), args.rewrite_local_remote_tracking)
        dump(local(root, args.output), result)
    else:
        result = apply(root, json.loads(local(root, args.plan).read_text()), local(root, args.audit))
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, subprocess.CalledProcessError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
