"""Apply reviewed remake outputs to all linked copies without changing Markdown URLs."""
import hashlib,json,shutil
from pathlib import Path
from PIL import Image
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()

def apply():
 mp=HERE/'manifest.json';m=json.loads(mp.read_text());inv=json.loads((HERE/'inventory.json').read_text());active={}
 for b in m['batches']:
  for rid,o in b.get('outputs',{}).items():
   if rid in b.get('superseded_records',[]):continue
   if rid in active:raise ValueError('Duplicate active record: '+rid)
   if o.get('visual_review',{}).get('status')!='pass':raise ValueError('Review not complete: '+rid)
   image=ROOT/o['path']
   if sha(image)!=o['sha256']:raise ValueError('Output hash changed')
   with Image.open(image) as im:im.verify()
   active[rid]=(b,o)
 assert set(active)==set(inv['selected_ids'])
 books={}
 for rec in inv['records']:
  if rec['id'] not in active:
   for name in rec['paths']:
    if sha(ROOT/name)!=rec['sha256']:raise ValueError('Unexpected change to unselected artwork: '+name)
   continue
  b,o=active[rec['id']]
  for name in rec['paths']:
   if sha(ROOT/name) not in {rec['sha256'],o['sha256']}:raise ValueError('Selected artwork changed outside this repair: '+name)
  book=books.setdefault(rec['manifest'],json.loads((ROOT/rec['manifest']).read_text()))
  for name in rec['paths']:shutil.copyfile(ROOT/o['path'],ROOT/name)
  for index in rec['indices']:
   item=book['items'][index]
   item.update(sha256=o['sha256'],size=o['size'],batch=b['id'],visual_review=o['visual_review'],watermark_remediation=m['run_id'])
  book['status']='verified'
  book.setdefault('run_id',m['base_completion_records'][rec['book']]['run_id'])
  book['watermark_remediation']={'run_id':m['run_id'],'manifest':mp.relative_to(ROOT).as_posix(),'scope':'Only the identified visible-watermark artwork was regenerated; unselected artwork unchanged.'}
  rec['replacement']=dict(o,batch=b['id']);rec['status']='replaced'
 for rel,book in books.items():
  for b in m['batches']:
   adopted=[r for r in inv['records'] if r['manifest']==rel and r['id'] in active and active[r['id']][0]['id']==b['id']]
   if not adopted:continue
   copy={k:v for k,v in b.items() if k not in ['outputs','download_request']}
   copy.update(items=[i for r in adopted for i in r['indices']],status='reviewed',visual_review={'status':'pass','notes':'Remake source and cropped final images inspected; useful crops exclude reserved blank cells/strip and have no visible watermark.'})
   existing=next((i for i,old in enumerate(book['batches']) if old['id']==copy['id']),None)
   if existing is None:book['batches'].append(copy)
   else:book['batches'][existing]=copy
  (ROOT/rel).write_text(json.dumps(book,ensure_ascii=False,indent=2)+'\n')
 inv['status']='replacements_applied';(HERE/'inventory.json').write_text(json.dumps(inv,ensure_ascii=False,indent=2)+'\n');m['status']='applied_awaiting_browser_qa';mp.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print('Applied',len(active),'unique artworks to',sum(len(r['indices']) for r in inv['records'] if r['id'] in active),'positions.')
if __name__=='__main__':apply()
