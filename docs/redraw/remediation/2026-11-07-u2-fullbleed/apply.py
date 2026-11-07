"""Validate all 45 reviewed replacements before applying; interrupted writes are resumable."""
from pathlib import Path
import json,hashlib,shutil
from PIL import Image
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
p=HERE/'manifest.json';m=json.loads(p.read_text());active={}
for b in m['batches']:
 for key,o in b.get('outputs',{}).items():
  index=int(key)
  if index in b.get('superseded_indices',[]):continue
  assert index not in active,index
  assert o.get('visual_review',{}).get('status')=='pass',index
  assert sha(ROOT/o['path'])==o['sha256']
  with Image.open(ROOT/o['path']) as im:im.verify()
  active[index]=(b,o)
assert set(active)==set(range(45)),sorted(set(range(45))-set(active))
mp=ROOT/m['book_manifest'];bm=json.loads(mp.read_text())
# Refuse to overwrite unrelated later edits to this manifest on the first apply.
if m['status'] not in ['applied_awaiting_browser_qa','complete']:
 assert sha(mp)==m['base_manifest_sha256'],'Book manifest changed outside this run'
for i in m['items']:
 b,o=active[i['index']];assert sha(ROOT/i['path']) in [i['before_sha256'],o['sha256']],i['path']
for i in m['items']:
 b,o=active[i['index']];shutil.copyfile(ROOT/o['path'],ROOT/i['path']);item=bm['items'][i['index']]
 item.update(sha256=o['sha256'],size=o['size'],batch=b['id'],visual_review=o['visual_review'],fullbleed_remediation=m['run_id'],watermark_remediation=m['run_id'])
for b in m['batches']:
 adopted=[idx for idx,(batch,o) in active.items() if batch['id']==b['id']]
 if not adopted:continue
 meta={k:v for k,v in b.items() if k not in ['download_request']};meta['items']=adopted
 old=next((i for i,x in enumerate(bm['batches']) if x['id']==b['id']),None)
 if old is None:bm['batches'].append(meta)
 else:bm['batches'][old]=meta
bm.setdefault('previous_remediations',[])
previous=bm.get('watermark_remediation')
if previous and previous.get('run_id')!=m['run_id'] and previous not in bm['previous_remediations']:bm['previous_remediations'].append(previous)
bm['watermark_remediation']={'run_id':m['run_id'],'manifest':p.relative_to(ROOT).as_posix(),'scope':'All 45 displayed artworks regenerated with reserved discard cell or strip; final crops inspected for visible watermark.'}
bm['status']='verified';bm['fullbleed_remediation']={'run_id':m['run_id'],'manifest':p.relative_to(ROOT).as_posix(),'scope':'All 45 illustrations redrawn in U1 atlas style, natural scene backgrounds to all four edges.'}
mp.write_text(json.dumps(bm,ensure_ascii=False,indent=2)+'\n');m['status']='applied_awaiting_browser_qa';p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print('Applied 45 reviewed new illustrations')
