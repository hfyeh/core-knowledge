"""Print near-white divider bands in a new sheet to support manual crop decisions."""
from pathlib import Path
from PIL import Image
import json,argparse
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
a=argparse.ArgumentParser();a.add_argument('batch');ident=a.parse_args().batch
m=json.loads((HERE/'manifest.json').read_text());b=next(b for b in m['batches'] if b['id']==ident);im=Image.open(ROOT/b['source']).convert('RGB');w,h=im.size
for name,vertical,samples,extent in [('top-x',True,range(round(h*.05),round(h*.44),5),w),('bottom-x',True,range(round(h*.56),round(h*.94),5),w),('y',False,range(round(w*.03),round(w*.63),8),h)]:
 runs=[]
 for a in range(extent):
  white=sum(min(im.getpixel((a,s) if vertical else (s,a)))>240 for s in samples)/len(samples)>.95
  if white:
   if runs and a==runs[-1][-1]+1:runs[-1].append(a)
   else:runs.append([a])
 print(name,[(r[0],r[-1]) for r in runs if len(r)>2])
