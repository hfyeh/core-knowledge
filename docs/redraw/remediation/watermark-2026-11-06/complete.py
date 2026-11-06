"""Validate this two-book repair and prepare manifests/registry for one scoped commit."""
from pathlib import Path
import json,hashlib,subprocess,datetime,sys
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
sys.path.insert(0,str(ROOT/'skills/core-knowledge-redraw/scripts'))
from workflow import verify,browser_proof
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
mp=HERE/'manifest.json';m=json.loads(mp.read_text());inv=json.loads((HERE/'inventory.json').read_text());rp=ROOT/'docs/redraw/registry.json';registry=json.loads(rp.read_text());selected=set(inv['selected_ids']);changed=[]
for r in inv['records']:
 for rel in r['paths']:
  expected=r['replacement']['sha256'] if r['id'] in selected else r['sha256']
  assert sha(ROOT/rel)==expected,rel
 if r['id'] in selected:changed+=r['paths']
assert len(selected)==23 and len(changed)==26
removed_dirs=['History & Geography/Kindergarten/images/CKHG_GK_U1/','History & Geography/Kindergarten/images/CKHG_GK_U2/']
for rel in removed_dirs:
 assert not (ROOT/rel).exists()
 assert not subprocess.check_output(['git','rev-list','--all','--',rel],cwd=ROOT).strip(),rel
u2audit=json.loads((ROOT/'docs/redraw/books/gks-u2-native-americans-sr-web-6399ee/history-cleanup.json').read_text())
for oid in u2audit['original_blob_ids']:
 assert subprocess.run(['git','cat-file','-e',oid],cwd=ROOT,stderr=subprocess.DEVNULL).returncode!=0,oid
game=subprocess.check_output(['git','rev-parse','feat/nile-courier'],cwd=ROOT,text=True).strip();assert game=='34aec731120af40e10fd64763d55f97f9bc7d999'
assert not subprocess.check_output(['git','ls-files','*.html','*.htm'],cwd=ROOT).strip()
now=datetime.datetime.now(datetime.timezone.utc).isoformat()
proof={'checked_at':now,'selected_unique_artworks':23,'replaced_file_paths':26,'unselected_unique_artworks_unchanged':95,'removed_original_directories_absent_from_all_local_refs':removed_dirs,'u2_original_blob_ids_absent':len(u2audit['original_blob_ids']),'u1_original_blob_cleanup':'Legacy audit records 85 deleted original blobs; individual IDs were not retained. No new object-level claim beyond that audit.','games_branch':game,'tracked_html':0,'remote_push_performed':False}
for number,(book,base) in enumerate(m['base_completion_records'].items(),1):
 p=ROOT/base['manifest'];bm=json.loads(p.read_text());qa=json.loads((HERE/'review'/f'u{number}-browser-verification.json').read_text())
 qa['screenshots']=[str((HERE/s).relative_to(ROOT)) for s in qa['screenshots']]
 bm.setdefault('verification',{})['browser']=qa
 bm['verification']['scripted']=verify(ROOT,bm);browser_proof(bm)
 bm['status']='complete';bm['watermark_remediation']['status']='verified';p.write_text(json.dumps(bm,ensure_ascii=False,indent=2)+'\n')
 entry=dict(base,status='complete',book_sha256=sha(ROOT/book),manifest_sha256=sha(p),remediation=mp.relative_to(ROOT).as_posix());entry.pop('legacy_commit_subject',None);registry['books'][book]=entry
rp.write_text(json.dumps(registry,ensure_ascii=False,indent=2)+'\n')
m.update(status='complete',completed_at=now,verification=proof,completion_evidence='A new commit with both original book/run trailers must contain this manifest and refreshed registry entries; do not rely on older completion commits.')
mp.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');(HERE/'review'/'repair-verification.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n');print(json.dumps(proof,ensure_ascii=False,indent=2))
