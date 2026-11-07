"""Build contact sheets of final crops, with enlarged lower-right corners."""
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
import json,argparse
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3]
a=argparse.ArgumentParser();a.add_argument('batch');ident=a.parse_args().batch
m=json.loads((HERE/'manifest.json').read_text());b=next(x for x in m['batches'] if x['id']==ident)
canvas=Image.new('RGB',(1500,1000),'#ddd');d=ImageDraw.Draw(canvas)
for pos,(index,o) in enumerate(b['outputs'].items()):
 x=pos%3*500;y=pos//3*500;im=Image.open(ROOT/o['path']).convert('RGB');thumb=ImageOps.contain(im,(390,430));canvas.paste(thumb,(x,y+35));d.text((x+5,y+8),f'{index} ({im.width}x{im.height})',fill='black');w,h=im.size
 canvas.paste(im.crop((w-80,h-80,w,h)).resize((100,100)),(x+395,y+35));d.text((x+395,y+142),'corner',fill='black')
canvas.save(HERE/'review'/f'{ident}.jpg',quality=94)
