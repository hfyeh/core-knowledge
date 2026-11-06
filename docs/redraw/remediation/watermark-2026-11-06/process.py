"""Crop only newly generated remake sheets; useful cells exclude reserved blank space."""
from pathlib import Path
import json,hashlib,argparse
from PIL import Image
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]

def process(batch_id):
 p=HERE/'manifest.json';m=json.loads(p.read_text());b=next(b for b in m['batches'] if b['id']==batch_id);src=ROOT/b['source'];(HERE/'replacements'/batch_id).mkdir(parents=True,exist_ok=True)
 with Image.open(src) as source:
  source.load();source=source.convert('RGB');w,h=source.size;cols,rows=b['layout']
  if (cols,rows)!=(1,1) and abs((w/h)/(cols/rows)-1)>.12:raise ValueError('Unexpected sheet aspect ratio')
  for cell,rid in zip(b['useful_cells'],b['record_ids']):
   assert cell not in b['reserved_cells']
   if (cols,rows)==(1,1):box=(0,0,round(w*b['crop_left_fraction']),h)
   else:
    x,y=cell%cols,cell//cols;box=(round(x*w/cols)+5,round(y*h/rows)+5,round((x+1)*w/cols)-5,round((y+1)*h/rows)-5)
   panel=source.crop(box)
   if min(panel.size)<300:raise ValueError('Output too small')
   output=HERE/'replacements'/batch_id/f'{rid}.png';panel.save(output,optimize=True)
   b.setdefault('outputs',{})[rid]={'path':output.relative_to(ROOT).as_posix(),'sha256':hashlib.sha256(output.read_bytes()).hexdigest(),'crop_box':list(box),'size':list(panel.size),'status':'needs_visual_review'}
 b['source_sha256']=hashlib.sha256(src.read_bytes()).hexdigest();b['source_size']=[w,h];b['status']='processed';p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print(batch_id, list(b['outputs']))

if __name__=='__main__':
 a=argparse.ArgumentParser(description=__doc__);a.add_argument('batch');process(a.parse_args().batch)
