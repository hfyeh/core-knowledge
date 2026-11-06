"""Create review contact sheets from new final crops, including enlarged corners."""
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
import json
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
m=json.loads((HERE/'manifest.json').read_text());outputs=[]
for b in m['batches']:
 for rid,o in b.get('outputs',{}).items():
  if rid not in b.get('superseded_records',[]):outputs.append((rid,o))
(HERE/'review').mkdir(exist_ok=True)
for start in range(0,len(outputs),8):
 canvas=Image.new('RGB',(1200,1440),'#ddd');d=ImageDraw.Draw(canvas)
 for pos,(rid,o) in enumerate(outputs[start:start+8]):
  x=(pos%2)*600;y=(pos//2)*360;im=Image.open(ROOT/o['path']).convert('RGB')
  thumb=ImageOps.contain(im,(430,310));canvas.paste(thumb,(x,y+30));d.text((x+10,y+8),rid,fill='black')
  w,h=im.size;corner=im.crop((max(0,w-100),max(0,h-100),w,h)).resize((150,150));canvas.paste(corner,(x+440,y+30));d.text((x+440,y+190),'bottom right',fill='black')
 canvas.save(HERE/'review'/f'final-crops-{start//8+1:02}.jpg',quality=93)
print('Reviewed candidates:',len(outputs))
