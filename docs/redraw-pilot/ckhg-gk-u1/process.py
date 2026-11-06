"""Split only newly generated Gemini sheets; HTML is built separately into dist."""
from pathlib import Path
import json, hashlib
from PIL import Image, ImageOps, ImageDraw
ROOT=Path(__file__).resolve().parents[3]
HERE=Path(__file__).resolve().parent
M=json.loads((HERE/'manifest.json').read_text())
BOOK=ROOT/M['book']
for b in M['batches']:
    src=HERE/'source'/f"{b['id']}.png"
    if not src.exists(): continue
    source_hash=hashlib.sha256(src.read_bytes()).hexdigest()
    if b.get('processed_sha256')==source_hash: continue
    b['processed_sha256']=source_hash
    im=Image.open(src).convert('RGB'); w,h=im.size; cols,rows=b['layout']
    for cell,i in enumerate(b['items']):
        item=M['items'][i]; out=BOOK.parent/item['new_url'];out.parent.mkdir(parents=True,exist_ok=True)
        if cols==rows==1: panel=im
        else:
            # Five-pixel inset removes generated separator lines, preserving each scene.
            x,y=cell%cols,cell//cols
            panel=im.crop((round(x*w/cols)+5,round(y*h/rows)+5,round((x+1)*w/cols)-5,round((y+1)*h/rows)-5))
        panel.save(out,optimize=True)
        item.update(status='ready',size=list(panel.size),batch=b['id'],sha256=hashlib.sha256(out.read_bytes()).hexdigest())
for item in M['items'][73:]:
    source=M['items'][item['reuse_from']]; src=BOOK.parent/source['new_url']
    if src.exists():
        dst=BOOK.parent/item['new_url'];dst.write_bytes(src.read_bytes())
        item.update(status='ready',size=source['size'],batch=source['batch'],sha256=source['sha256'])
(M['verification'] if 'verification' in M else M.setdefault('verification',{}))['ready_links']=sum(i.get('status')=='ready' for i in M['items'])
(HERE/'manifest.json').write_text(json.dumps(M,ensure_ascii=False,indent=2)+'\n')
for b in M['batches']:
    src=HERE/'source'/f"{b['id']}.png"
    preview=HERE/'source'/f"{b['id']}-preview.jpg"
    if src.exists() and (not preview.exists() or preview.stat().st_mtime < src.stat().st_mtime):
        im=Image.open(src).convert('RGB');im.thumbnail((1200,850));im.save(preview,quality=88)
print(f'Ready: {M["verification"]["ready_links"]}/85 links')
