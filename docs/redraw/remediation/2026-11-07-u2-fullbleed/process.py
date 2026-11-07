"""Crop only freshly generated sheets, excluding blank cell and edge gutters."""
from pathlib import Path
import json,hashlib,argparse
from PIL import Image
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
def process(ident):
 p=HERE/'manifest.json';m=json.loads(p.read_text());b=next(x for x in m['batches'] if x['id']==ident)
 with Image.open(ROOT/b['source']) as im:
  im.load();im=im.convert('RGB');w,h=im.size
  assert abs(w/h/(2 if b['layout']==[1,1] else 1.5)-1)<.12,'Unexpected layout'
  b['source_size']=[w,h];b['source_sha256']=hashlib.sha256((ROOT/b['source']).read_bytes()).hexdigest();b['outputs']={}
  for cell,index in zip(b['useful_cells'],b['indices']):
   assert cell not in b['reserved_cells'];cx=(cell%3+.5)*w/3;cy=(cell//3+.5)*h/2
   rect=b.get('cell_rectangles',{}).get(str(cell))
   if rect:
    left,top,right,bottom=rect;dx=b.get('rectangle_inset_pixels',round((right-left)*.03));dy=b.get('rectangle_inset_pixels',round((bottom-top)*.03));box=(left+dx,top+dy,right-dx,bottom-dy)
   else:
    side=round(min(w/3,h/2)*.94);x=round(cx-side/2);y=round(cy-side/2);box=(x,y,x+side,y+side)
   panel=im.crop(box);assert min(panel.size)>=400
   dest=HERE/'replacements'/ident/f'{index:02}.png';dest.parent.mkdir(parents=True,exist_ok=True);panel.save(dest,optimize=True)
   b['outputs'][str(index)]={'path':dest.relative_to(ROOT).as_posix(),'crop_box':list(box),'size':list(panel.size),'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'status':'needs_visual_review'}
 b['status']='cropped_needs_review';p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print(ident,b['source_size'],list(b['outputs']))
if __name__=='__main__':
 a=argparse.ArgumentParser();a.add_argument('batch');process(a.parse_args().batch)
