import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPTS = Path(__file__).resolve().parents[1] / 'scripts'
sys.path.insert(0, str(SCRIPTS))
import workflow


class WorkflowTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='redraw-skill-test-')
        self.root = Path(self.tmp.name)
        self.git('init', '-q')
        self.git('config', 'user.name', 'Fixture')
        self.git('config', 'user.email', 'fixture@example.invalid')

    def tearDown(self):
        self.tmp.cleanup()

    def git(self, *args, data=None):
        return subprocess.check_output(['git', '-C', str(self.root), *args], input=data)

    def write(self, path, text):
        p = self.root / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
        return p

    def run_script(self, script, *args, ok=True):
        result = subprocess.run([sys.executable, str(SCRIPTS / script), '--repo', str(self.root), *args], capture_output=True, text=True)
        if ok:
            self.assertEqual(result.returncode, 0, result.stderr)
            return json.loads(result.stdout)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        return result

    def catalog(self):
        paths = {
            'g1': 'History & Geography/Grade 1/U1_SR.md',
            'u1': 'History & Geography/Kindergarten/U1_SR.md',
            'u2': 'History & Geography/Kindergarten/GKS_U2_SR.md',
            'u10': 'History & Geography/Kindergarten/U10_SR.md',
        }
        self.write('INDEX.md', '## Grade 1\n| [學生讀本](<' + paths['g1'] + '>) |\n## Kindergarten\n' + '\n'.join('| [學生讀本](<' + paths[k] + '>) |' for k in ['u1', 'u2', 'u10']))
        for path in paths.values():
            self.write(path, '# Book\n![figure](images/original.png)\n')
        self.ledger({p: 'translated' for p in paths.values()})
        self.git('add', '.')
        self.git('commit', '-qm', 'catalog')
        return paths

    def ledger(self, states, subject=None):
        self.write('docs/books.json', json.dumps({'schema': 1, 'books': {
            book: {'subject': subject or book.split('/')[0], 'type': 'Student Reader', 'state': state}
            for book, state in states.items()}}))

    def registry(self, entries):
        self.write('docs/redraw/registry.json', json.dumps({'schema': 1, 'books': entries}))

    def test_curriculum_order_uses_index_rows_not_reverse_grade_or_filename(self):
        paths = self.catalog()
        self.assertEqual(self.run_script('workflow.py', 'next')['book'], paths['u1'])
        self.registry({paths['u1']: {'status': 'in_progress', 'run_id': 'one'}})
        self.assertEqual(self.run_script('workflow.py', 'next')['reason'], 'resume')

    def test_complete_flag_without_a_commit_resumes_instead_of_skipping(self):
        paths = self.catalog()
        self.registry({paths['u1']: {'status': 'complete', 'run_id': 'not-committed'}})
        choice = self.run_script('workflow.py', 'next')
        self.assertEqual(choice['book'], paths['u1'])
        self.assertEqual(choice['reason'], 'resume_commit')

    def test_pending_run_is_resumed_before_an_earlier_unstarted_book(self):
        paths = self.catalog()
        self.registry({paths['u2']: {'status': 'verified', 'run_id': 'two'}})
        self.assertEqual(self.run_script('workflow.py', 'next')['book'], paths['u2'])

    def test_series_index_with_relative_links_resumes_pending_run(self):
        paths = self.catalog()
        index = self.root / 'INDEX.md'
        self.write('History & Geography/INDEX.md', index.read_text().replace('History & Geography/', ''))
        index.unlink()
        self.registry({paths['g1']: {'status': 'in_progress', 'run_id': 'one'}})
        choice = self.run_script('workflow.py', 'next')
        self.assertEqual(choice['book'], paths['g1'])
        self.assertEqual(choice['reason'], 'resume')

    def test_inventory_finds_reference_images_html_and_plain_image_links(self):
        path = 'History & Geography/Kindergarten/U2_SR.md'
        self.write(path, '# Chapter\n![nested [alt]][picture]\n\n[picture]: <images/a b.PNG> "title"\n\n<img src="images/c.webp" alt="C">\n\n[查看](images/d.svg?download=1)\n')
        result = self.run_script('workflow.py', 'inventory', '--book', path)
        self.assertEqual([i['old_url'] for i in result['items']], ['images/a b.PNG', 'images/c.webp', 'images/d.svg?download=1'])

    def test_completed_book_survives_commit_hash_rewrite_but_not_missing_artwork(self):
        from PIL import Image
        paths = self.catalog()
        book = paths['u1']
        image = self.root / Path(book).parent / 'images/new.png'
        image.parent.mkdir(parents=True)
        Image.new('RGB', (8, 8), 'green').save(image)
        self.write(book, '# Finished\n![new](images/new.png)\n')
        manifest = {'book': book, 'status': 'complete', 'items': [{'slot_id': 'one', 'old_url': 'images/original.png', 'new_url': 'images/new.png', 'sha256': hashlib.sha256(image.read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}}], 'verification': {'scripted': {'images': 1, 'missing': 0, 'old_image_references': 0}, 'browser': {'images': 1, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 1}}}
        manifest_path = self.write('proof/manifest.json', json.dumps(manifest))
        self.registry({book: {'status': 'complete', 'run_id': 'stable-run', 'manifest': 'proof/manifest.json', 'book_sha256': hashlib.sha256((self.root/book).read_bytes()).hexdigest(), 'manifest_sha256': hashlib.sha256(manifest_path.read_bytes()).hexdigest()}})
        self.git('add', '.')
        self.git('commit', '-qm', 'Finished\n\nRedraw-Book: '+book+'\nRedraw-Run: stable-run')
        original_commit = self.git('rev-parse', 'HEAD')
        self.git('commit', '--amend', '-qm', 'Rewritten metadata\n\nRedraw-Book: '+book+'\nRedraw-Run: stable-run')
        self.assertNotEqual(self.git('rev-parse', 'HEAD'), original_commit)
        self.assertEqual(self.run_script('workflow.py', 'next')['book'], paths['u2'])
        image.write_bytes(b'corrupted artwork')
        self.assertEqual(self.run_script('workflow.py', 'next')['reason'], 'repair_completion')
        image.unlink()
        self.assertEqual(self.run_script('workflow.py', 'next')['reason'], 'repair_completion')
        (self.root/book).unlink()

    def test_renamed_book_is_found_through_old_trailer_path(self):
        from PIL import Image
        paths = self.catalog()
        old, new = paths['u1'], 'History & Geography/Kindergarten/CKHG_GK_U1_Renamed_SR.md'
        image = self.root / Path(old).parent / 'images/new.png'
        image.parent.mkdir(parents=True)
        Image.new('RGB', (8, 8), 'green').save(image)
        self.write(old, '# Finished\n![new](images/new.png)\n')
        manifest = {'book': old, 'status': 'complete', 'items': [{'slot_id': 'one', 'old_url': 'images/original.png', 'new_url': 'images/new.png', 'sha256': hashlib.sha256(image.read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}}], 'verification': {'scripted': {'images': 1, 'missing': 0, 'old_image_references': 0}, 'browser': {'images': 1, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 1}}}
        book_sha = hashlib.sha256((self.root/old).read_bytes()).hexdigest()
        record = lambda m: {'status': 'complete', 'run_id': 'stable-run', 'manifest': 'proof/manifest.json', 'book_sha256': book_sha, 'manifest_sha256': hashlib.sha256(m.read_bytes()).hexdigest()}
        self.registry({old: record(self.write('proof/manifest.json', json.dumps(manifest)))})
        self.git('add', '.')
        self.git('commit', '-qm', 'Finished\n\nRedraw-Book: '+old+'\nRedraw-Run: stable-run')
        # Rename without new trailers: only `renamed_from` ties the book to its redraw commit.
        self.git('mv', old, new)
        manifest['book'] = new
        entry = record(self.write('proof/manifest.json', json.dumps(manifest)))
        self.write('INDEX.md', (self.root / 'INDEX.md').read_text().replace(old, new))
        self.ledger({new if p == old else p: 'translated' for p in paths.values()})
        self.registry({new: entry})
        self.git('add', '.')
        self.git('commit', '-qm', 'Rename')
        self.assertEqual(self.run_script('workflow.py', 'next')['reason'], 'resume_commit')
        self.registry({new: dict(entry, renamed_from=[old])})
        self.git('add', '.')
        self.git('commit', '-qm', 'Record old name')
        self.assertEqual(self.run_script('workflow.py', 'next')['book'], paths['u2'])

    def test_select_only_starts_books_in_translated_state(self):
        paths = self.catalog()
        self.ledger({paths['u1']: 'untranslated', paths['u2']: 'translated'})
        choice = self.run_script('workflow.py', 'next')
        self.assertEqual(choice['book'], paths['u2'])
        self.assertEqual(choice['reason'], 'unstarted')
        self.assertIn(paths['u1'], choice.get('skipped_untranslated', []))

    def test_start_refuses_science_books(self):
        book = 'Science/Kindergarten/U1_SB.md'
        self.write(book, '# Book\n![figure](images/original.png)\n')
        result = self.run_script('workflow.py', 'start', '--book', book, ok=False)
        self.assertIn('only applies to History & Geography', result.stderr)

    def test_prepare_complete_requires_browser_qa_and_accepts_external_only_original(self):
        from PIL import Image
        book = 'book.md'
        self.write(book, '![new](new.png)\n')
        image = self.root / 'new.png'
        Image.new('RGB', (8, 8), 'blue').save(image)
        self.git('add', '.')
        self.git('commit', '-qm', 'fixture')
        manifest = {'book': book, 'run_id': 'external-run', 'original_paths': [], 'items': [{'slot_id': 'one', 'old_url': 'https://example.invalid/old.png', 'new_url': 'new.png', 'sha256': hashlib.sha256(image.read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}}]}
        self.write('manifest.json', json.dumps(manifest))
        self.write('audit.json', json.dumps({'book': book, 'run_id': 'external-run', 'original_paths_remaining': 0, 'original_blobs_remaining': 0, 'original_blob_ids': []}))
        failed = self.run_script('workflow.py', 'prepare-complete', '--manifest', 'manifest.json', '--audit', 'audit.json', ok=False)
        self.assertIn('browser QA', failed.stderr)
        manifest['verification'] = {'browser': {'images': 1, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 1}}
        self.write('manifest.json', json.dumps(manifest))
        self.ledger({book: 'translated'}, subject='History & Geography')
        result = self.run_script('workflow.py', 'prepare-complete', '--manifest', 'manifest.json', '--audit', 'audit.json')
        self.assertIn('Redraw-Run: external-run', result['commit_trailers'])
        self.assertEqual(json.loads((self.root / 'docs/books.json').read_text())['books'][book]['state'], 'review')
        self.write(book, '![new](new.png)\n[view image](new.png)\n')
        linked = dict(manifest['items'][0], slot_id='two', kind='image_link')
        manifest['items'].append(linked)
        manifest['verification']['browser']['gallery_cards'] = 2
        self.write('manifest.json', json.dumps(manifest))
        mixed = self.run_script('workflow.py', 'prepare-complete', '--manifest', 'manifest.json', '--audit', 'audit.json')
        self.assertEqual(mixed['images'], 2)

    def test_zero_image_book_is_selected_and_started(self):
        book = 'History & Geography/Kindergarten/U1_SR.md'
        self.write('INDEX.md', '## Kindergarten\n| [學生讀本](<' + book + '>) |\n')
        self.write(book, '# Book\n\n<!-- figure: cover -->\n\nText.\n\n<!-- figure -->\n')
        self.ledger({book: 'translated'})
        self.registry({book: {'status': 'no_images'}})
        self.git('add', '.')
        self.git('commit', '-qm', 'text-only')
        choice = self.run_script('workflow.py', 'next')
        self.assertEqual((choice['book'], choice['reason']), (book, 'unstarted'))
        self.assertEqual((choice['existing_images'], choice['figure_placeholders']), (0, 2))
        started = self.run_script('workflow.py', 'start')
        manifest = json.loads((self.root / started['record']['manifest']).read_text())
        self.assertEqual((manifest['items'], manifest['original_paths']), ([], []))

    def completion_fixture(self, text):
        from PIL import Image
        book = 'book.md'
        self.write(book, text)
        image = self.root / 'new.png'
        Image.new('RGB', (8, 8), 'blue').save(image)
        manifest = {'book': book, 'run_id': 'no-audit-run', 'original_paths': ['old.png'], 'items': [{'slot_id': 'one', 'old_url': 'new:one', 'new_url': 'new.png', 'sha256': hashlib.sha256(image.read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}}], 'verification': {'browser': {'images': 1, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 1}}}
        self.write('manifest.json', json.dumps(manifest))
        self.ledger({book: 'translated'}, subject='History & Geography')
        return book

    def test_prepare_complete_without_audit_completes_when_no_originals_in_git(self):
        book = self.completion_fixture('<!-- figure -->\n![new](new.png)\n')
        failed = self.run_script('workflow.py', 'prepare-complete', '--manifest', 'manifest.json', ok=False)
        self.assertIn('placeholder', failed.stderr)
        self.write(book, '![new](new.png)\n')
        result = self.run_script('workflow.py', 'prepare-complete', '--manifest', 'manifest.json')
        self.assertIn('Redraw-Run: no-audit-run', result['commit_trailers'])
        entry = json.loads((self.root / 'docs/redraw/registry.json').read_text())['books'][book]
        self.assertEqual((entry['status'], entry['history']), ('complete', 'no_original_images_in_git'))

    def test_prepare_complete_without_audit_defers_when_originals_are_in_git(self):
        self.write('old.png', 'ORIGINAL')
        self.git('add', 'old.png')
        self.git('commit', '-qm', 'original')
        book = self.completion_fixture('![new](new.png)\n')
        self.run_script('workflow.py', 'prepare-complete', '--manifest', 'manifest.json')
        entry = json.loads((self.root / 'docs/redraw/registry.json').read_text())['books'][book]
        self.assertEqual(entry['status'], 'history_deferred')

    def test_old_trailer_cannot_prove_uncommitted_repair_complete(self):
        from PIL import Image
        paths = self.catalog()
        book = paths['u1']
        self.git('commit', '--allow-empty', '-qm', 'Old marker\n\nRedraw-Book: '+book+'\nRedraw-Run: stable-run')
        image = self.root / Path(book).parent / 'images/new.png'
        image.parent.mkdir(parents=True)
        Image.new('RGB', (8, 8), 'blue').save(image)
        self.write(book, '![new](images/new.png)\n')
        manifest = {'book': book, 'status': 'complete', 'items': [{'slot_id': 'one', 'old_url': 'images/original.png', 'new_url': 'images/new.png', 'sha256': hashlib.sha256(image.read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}}], 'verification': {'browser': {'images': 1, 'unloaded': 0, 'brokenAnchors': [], 'gallery_cards': 1}}}
        manifest_path = self.write('proof/manifest.json', json.dumps(manifest))
        self.registry({book: {'status': 'complete', 'run_id': 'stable-run', 'manifest': 'proof/manifest.json', 'book_sha256': hashlib.sha256((self.root/book).read_bytes()).hexdigest(), 'manifest_sha256': hashlib.sha256(manifest_path.read_bytes()).hexdigest()}})
        self.assertEqual(self.run_script('workflow.py', 'next')['reason'], 'resume_commit')

    def purge_fixture(self, shared=False):
        old = 'images/old-original.png'
        self.write(old, 'ORIGINAL IMAGE BYTES')
        self.write('book.md', '![old](images/old-original.png)\n')
        self.write('other.md', '# Keep me\n')
        if shared:
            self.write('images/shared-copy.png', 'ORIGINAL IMAGE BYTES')
        self.git('add', '.')
        self.git('commit', '-qm', 'original')
        self.git('branch', 'other-branch')
        oid = self.git('rev-parse', 'HEAD:' + old).decode().strip()
        self.write('book.md', '![new](images/new.png)\n')
        self.write('images/new.png', 'NEW IMAGE BYTES')
        self.write('unrelated.tmp', 'keep untracked')
        return old, oid

    def test_purge_removes_all_refs_and_blobs_preserving_new_and_unrelated_work(self):
        old, oid = self.purge_fixture()
        unrelated_oid = self.git('hash-object', '-w', '--stdin', data=b'unrelated recovery blob').decode().strip()
        self.write('manifest.json', json.dumps({'book': 'book.md', 'run_id': 'fixture', 'owned_tracked_paths': ['book.md'], 'original_paths': [old]}))
        plan = self.run_script('purge.py', 'plan', '--manifest', 'manifest.json', '--output', 'purge-plan.json')
        self.assertEqual(plan['original_blob_ids'], [oid])
        result = self.run_script('purge.py', 'apply', '--plan', 'purge-plan.json', '--audit', 'audit.json')
        self.assertEqual(result['original_blobs_remaining'], 0)
        self.assertEqual((self.root / 'book.md').read_text(), '![new](images/new.png)\n')
        self.assertEqual((self.root / 'images/new.png').read_text(), 'NEW IMAGE BYTES')
        self.assertEqual((self.root / 'unrelated.tmp').read_text(), 'keep untracked')
        self.assertEqual(self.git('cat-file', 'blob', unrelated_oid), b'unrelated recovery blob')
        self.assertEqual(self.git('log', '--all', '--format=%H', '--', old), b'')
        self.assertNotEqual(subprocess.run(['git', '-C', str(self.root), 'cat-file', '-e', oid], capture_output=True).returncode, 0)
        self.assertEqual(self.git('show', 'other-branch:other.md'), b'# Keep me\n')

    def test_purge_plan_refuses_shared_blob_without_mutating_history(self):
        old, _ = self.purge_fixture(shared=True)
        before = self.git('rev-parse', 'HEAD')
        self.write('manifest.json', json.dumps({'book': 'book.md', 'run_id': 'fixture', 'owned_tracked_paths': ['book.md'], 'original_paths': [old]}))
        result = self.run_script('purge.py', 'plan', '--manifest', 'manifest.json', '--output', 'plan.json', ok=False)
        self.assertIn('shared', result.stderr.lower())
        self.assertEqual(self.git('rev-parse', 'HEAD'), before)

    def test_purge_local_remote_tracking_requires_explicit_opt_in_and_never_pushes(self):
        old, oid = self.purge_fixture()
        self.git('remote', 'add', 'origin', 'https://example.invalid/untouched.git')
        self.git('update-ref', 'refs/remotes/origin/master', 'HEAD')
        self.write('manifest.json', json.dumps({'book': 'book.md', 'run_id': 'fixture', 'owned_tracked_paths': ['book.md'], 'original_paths': [old]}))
        self.run_script('purge.py', 'plan', '--manifest', 'manifest.json', '--output', 'plan.json', ok=False)
        plan = self.run_script('purge.py', 'plan', '--manifest', 'manifest.json', '--output', 'plan.json', '--rewrite-local-remote-tracking')
        self.assertIn('refs/remotes/origin/master', plan['local_remote_tracking_refs'])
        result = self.run_script('purge.py', 'apply', '--plan', 'plan.json', '--audit', 'audit.json')
        self.assertFalse(result['remote_push_performed'])
        self.assertEqual(self.git('config', '--get', 'remote.origin.url').strip(), b'https://example.invalid/untouched.git')
        self.assertEqual(self.git('show', 'refs/remotes/origin/master:other.md'), b'# Keep me\n')
        self.assertNotEqual(subprocess.run(['git', '-C', str(self.root), 'cat-file', '-e', oid], capture_output=True).returncode, 0)

    def test_purge_refuses_unrelated_dirty_tracked_file(self):
        old, _ = self.purge_fixture()
        self.write('other.md', '# User work\n')
        self.write('manifest.json', json.dumps({'book': 'book.md', 'run_id': 'fixture', 'owned_tracked_paths': ['book.md'], 'original_paths': [old]}))
        self.run_script('purge.py', 'plan', '--manifest', 'manifest.json', '--output', 'plan.json')
        self.run_script('purge.py', 'apply', '--plan', 'plan.json', '--audit', 'audit.json', ok=False)
        self.assertEqual((self.root / 'other.md').read_text(), '# User work\n')

    def test_purge_refuses_when_book_still_uses_original(self):
        old, _ = self.purge_fixture()
        self.write('book.md', '![old](images/old-original.png)\n')
        self.write('manifest.json', json.dumps({'book': 'book.md', 'run_id': 'fixture', 'owned_tracked_paths': ['book.md'], 'original_paths': [old]}))
        self.run_script('purge.py', 'plan', '--manifest', 'manifest.json', '--output', 'plan.json')
        self.run_script('purge.py', 'apply', '--plan', 'plan.json', '--audit', 'audit.json', ok=False)
        self.assertTrue((self.root/old).exists())


    def test_webp_conversion_repoints_book_manifest_and_registry(self):
        from PIL import Image
        self.write('books/a.md', '# A\n\n![one](art/image-0001.png)\n\n[again](art/image-0001.png)\n')
        (self.root / 'books/art').mkdir()
        Image.new('RGBA', (40, 30), (20, 90, 80, 255)).save(self.root / 'books/art/image-0001.png')
        sha = hashlib.sha256((self.root / 'books/art/image-0001.png').read_bytes()).hexdigest()
        items = [dict(kind=kind, slot_id=str(n), old_url='old.jpg', new_url='art/image-0001.png', sha256=sha,
                      visual_review={'status': 'pass'}) for n, kind in enumerate(['image', 'image_link'])]
        self.write('m.json', json.dumps({'book': 'books/a.md', 'run_id': 'run-1', 'status': 'complete', 'items': items,
                                         'batches': [{'id': 'b', 'outputs': {'1': {'path': 'books/art/image-0001.png'}}}]}))
        self.write('docs/redraw/registry.json', json.dumps({'books': {'books/a.md': {
            'status': 'complete', 'run_id': 'run-1', 'manifest': 'm.json', 'book_sha256': 'old', 'manifest_sha256': 'old'}}}))
        run = lambda: json.loads(subprocess.check_output(
            [sys.executable, str(SCRIPTS / 'webp.py'), '--repo', str(self.root), '--manifest', 'm.json']))
        result = run()
        self.assertEqual((result['converted'], result['slots']), (1, 2))
        self.assertFalse((self.root / 'books/art/image-0001.png').exists())
        webp = self.root / 'books/art/image-0001.webp'
        with Image.open(webp) as image:
            self.assertEqual(image.size, (40, 30))
        self.assertNotIn('.png', (self.root / 'books/a.md').read_text())
        manifest = json.loads((self.root / 'm.json').read_text())
        self.assertEqual({i['new_url'] for i in manifest['items']}, {'art/image-0001.webp'})
        self.assertEqual({i['sha256'] for i in manifest['items']}, {hashlib.sha256(webp.read_bytes()).hexdigest()})
        self.assertEqual(manifest['batches'][0]['outputs']['1']['path'], 'books/art/image-0001.webp')
        entry = json.loads((self.root / 'docs/redraw/registry.json').read_text())['books']['books/a.md']
        self.assertEqual(entry['manifest_sha256'], hashlib.sha256((self.root / 'm.json').read_bytes()).hexdigest())
        self.assertEqual(entry['book_sha256'], hashlib.sha256((self.root / 'books/a.md').read_bytes()).hexdigest())
        self.assertEqual(run()['converted'], 0)

    def test_verify_requires_valid_and_unique_slot_id(self):
        from PIL import Image
        book = 'book.md'
        self.write(book, '![new1](new1.png)\n![new2](new2.png)\n')
        for name in ('new1.png', 'new2.png'):
            Image.new('RGB', (8, 8), 'blue').save(self.root / name)
        manifest = {
            'book': book, 'status': 'complete',
            'items': [
                {'slot_id': 'one', 'old_url': 'old1.png', 'new_url': 'new1.png',
                 'sha256': hashlib.sha256((self.root / 'new1.png').read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}},
                {'slot_id': None, 'old_url': 'old2.png', 'new_url': 'new2.png',
                 'sha256': hashlib.sha256((self.root / 'new2.png').read_bytes()).hexdigest(), 'visual_review': {'status': 'pass'}}
            ]
        }
        with self.assertRaises(ValueError) as ctx:
            workflow.verify(self.root, manifest)
        self.assertIn('slot_id', str(ctx.exception))

        manifest['items'][1]['slot_id'] = 'one'
        with self.assertRaises(ValueError) as ctx:
            workflow.verify(self.root, manifest)
        self.assertIn('Duplicate slot_id', str(ctx.exception))

        manifest['items'][1]['slot_id'] = 'two'
        result = workflow.verify(self.root, manifest)
        self.assertEqual(result['images'], 2)



if __name__ == '__main__':
    unittest.main()
