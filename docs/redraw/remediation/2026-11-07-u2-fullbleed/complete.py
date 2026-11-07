"""Prepare completion only after full-reader and gallery Chrome QA."""
from pathlib import Path
import json,hashlib,sys,subprocess,datetime
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
sys.path.insert(0,str(ROOT/'skills/core-knowledge-redraw/scripts'))
from workflow import verify,browser_proof
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
p=HERE/'manifest.json';m=json.loads(p.read_text());mp=ROOT/m['book_manifest'];bm=json.loads(mp.read_text())
qa=json.loads((HERE/'review/browser-verification.json').read_text());bm.setdefault('verification',{})['browser']=qa;bm['verification']['scripted']=verify(ROOT,bm);browser_proof(bm)
assert bm['verification']['scripted']['images']==45
assert all(i.get('fullbleed_remediation')==m['run_id'] for i in bm['items'])
assert all(bm['items'][i['index']]['sha256']!=i['before_sha256'] for i in m['items'])
old='History & Geography/Kindergarten/images/CKHG_GK_U2/'
assert not (ROOT/old).exists();assert not subprocess.check_output(['git','rev-list','--all','--',old],cwd=ROOT).strip()
audit=json.loads((ROOT/m['base_completion_record']['history_audit']).read_text())
for oid in audit['original_blob_ids']:assert subprocess.run(['git','cat-file','-e',oid],cwd=ROOT,stderr=subprocess.DEVNULL).returncode!=0
assert subprocess.check_output(['git','rev-parse','feat/nile-courier'],cwd=ROOT,text=True).strip()=='34aec731120af40e10fd64763d55f97f9bc7d999'
assert not subprocess.check_output(['git','ls-files','*.html','*.htm'],cwd=ROOT).strip()
bm['status']='complete';bm['fullbleed_remediation']['status']='verified';mp.write_text(json.dumps(bm,ensure_ascii=False,indent=2)+'\n')
rp=ROOT/'docs/redraw/registry.json';reg=json.loads(rp.read_text());entry=dict(m['base_completion_record'],status='complete',remediation=p.relative_to(ROOT).as_posix(),book_sha256=sha(ROOT/m['book']),manifest_sha256=sha(mp));reg['books'][m['book']]=entry;rp.write_text(json.dumps(reg,ensure_ascii=False,indent=2)+'\n')
m.update(status='complete',completed_at=datetime.datetime.now(datetime.timezone.utc).isoformat(),verification={'images':45,'original_paths_remaining':0,'original_blobs_remaining':0,'tracked_html':0,'remote_push_performed':False},completion_evidence='A new scoped commit with the original U2 book/run trailers must contain the refreshed registry and deliverables.')
p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print('Prepared U2 full redraw completion; commit still required.')
