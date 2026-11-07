"""Remove verified obsolete local remote-tracking cache; preserve unrelated objects."""
from pathlib import Path
import json,subprocess,hashlib,shutil,datetime
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
plan=json.loads((HERE/'remote-cache-cleanup-plan.json').read_text());run=json.loads((HERE/'manifest.json').read_text())['run_id']
def git(*args,data=None):return subprocess.check_output(['git','-C',str(ROOT),*args],input=data,stderr=subprocess.PIPE)
def value(*args):return git(*args).decode().strip()
def refs():return dict(s.split() for s in value('for-each-ref','--format=%(refname) %(objectname)').splitlines())
expected=dict(plan['local_refs'],**{'refs/remotes/origin/master':plan['remote_cache_oid'],'refs/remotes/origin/HEAD':plan['remote_cache_oid']})
assert refs()==expected,'Refs changed since read-only plan'
assert value('symbolic-ref','-q','refs/remotes/origin/HEAD')==plan['remote_head_symbolic_target']
assert set(plan['extra_blob_ids'])==set(plan['original_blob_ids'])
gd=Path(value('rev-parse','--absolute-git-dir'));lock=gd/'redraw-cleanup.lock';cp=gd/'redraw-cache-checkpoints'/run
assert not cp.exists() and not lock.exists(),'Existing cleanup state needs inspection'
for name in ['index.lock','MERGE_HEAD','rebase-merge','rebase-apply','gc.pid']:assert not (gd/name).exists(),name
changed=[p.decode() for p in git('diff','--name-only','-z').split(b'\0') if p]
work_hashes={p:hashlib.sha256((ROOT/p).read_bytes()).hexdigest() for p in changed}
with lock.open('x') as f:f.write(run)
cp.mkdir(parents=True,mode=0o700)
(cp/'plan.json').write_text(json.dumps(plan,indent=2)+'\n')
for oid in plan['preexisting_unreachable_blobs']:
 assert oid not in plan['original_blob_ids'];(cp/('blob-'+oid)).write_bytes(git('cat-file','blob',oid))
def state(phase): (cp/'state.json').write_text(json.dumps({'phase':phase,'run_id':run,'protected_blobs':plan['preexisting_unreachable_blobs']},indent=2)+'\n')
state('prepared')
try:
 git('symbolic-ref','--delete','refs/remotes/origin/HEAD')
 git('update-ref','-d','refs/remotes/origin/master',plan['remote_cache_oid'])
 state('obsolete_cache_refs_removed')
 assert refs()==plan['local_refs']
 git('reflog','expire','--expire=now','--all')
 with (cp/'gc.log').open('wb') as log:subprocess.run(['git','-C',str(ROOT),'gc','--prune=now'],stdout=log,stderr=log,check=True)
 state('pruned')
finally:
 for oid in plan['preexisting_unreachable_blobs']:
  assert git('hash-object','-w','--stdin',data=(cp/('blob-'+oid)).read_bytes()).decode().strip()==oid
assert refs()==plan['local_refs'],'Concurrent ref change; inspect before completion'
for oid in plan['original_blob_ids']:
 assert subprocess.run(['git','-C',str(ROOT),'cat-file','-e',oid],capture_output=True).returncode!=0,oid
old='History & Geography/Kindergarten/images/CKHG_GK_U2/'
assert not value('rev-list','--all','--',old)
assert all(hashlib.sha256((ROOT/p).read_bytes()).hexdigest()==digest for p,digest in work_hashes.items())
audit={'schema':1,'run_id':run,'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'operation':'Remove restored obsolete local remote-tracking refs, expire protected reflogs, GC, restore unrelated unreachable blobs. Local branches did not require another filter-branch rewrite.','removed_local_cache_refs':{r:v for r,v in expected.items() if r.startswith('refs/remotes/')},'local_refs_unchanged':plan['local_refs'],'original_blob_ids':plan['original_blob_ids'],'original_paths_remaining':0,'original_blobs_remaining':0,'unrelated_unreachable_blobs_preserved':plan['preexisting_unreachable_blobs'],'tracked_work_hashes_preserved':True,'outside_tree_matches_previous_rewritten_base':plan['outside_tree_matches_previous_rewritten_base'],'remote_push_performed':False}
(HERE/'remote-cache-cleanup.json').write_text(json.dumps(audit,indent=2)+'\n');shutil.rmtree(cp);lock.unlink();print(json.dumps({k:v for k,v in audit.items() if k not in ['original_blob_ids','unrelated_unreachable_blobs_preserved']},indent=2))
