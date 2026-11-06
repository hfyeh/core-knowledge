"""Split only newly generated Gemini sheets and build a local review gallery."""
from pathlib import Path
import json, html, hashlib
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
cards=[]
for item in M['items']:
    label=item.get('final_alt',item['alt'])
    rel='../../../'+str(Path(M['book']).parent/item['new_url'])
    status='已重繪' if item.get('status')=='ready' else '待繪製'
    img=f'<img loading="lazy" src="{html.escape(rel,quote=True)}" alt="{html.escape(label,quote=True)}">' if status=='已重繪' else '<div class="pending">待繪製</div>'
    cards.append(f'<figure>{img}<figcaption><b>{item["index"]:02d} {html.escape(label)}</b><br>{status}</figcaption></figure>')
css='body{font:16px/1.7 system-ui,sans-serif;background:#f8f4eb;color:#283b39;margin:0;padding:3vw}h1{font-size:28px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}figure{margin:0;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px #25352c12}img{display:block;width:100%;aspect-ratio:1;object-fit:contain}figcaption{padding:12px}.pending{height:260px;display:grid;place-items:center;color:#777}a{color:#16645b}'
(HERE/'gallery.html').write_text(f'<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>探索我們的世界：重繪試作</title><style>{css}</style><h1>探索我們的世界！｜重繪試作</h1><p>依正文重新設計，由 Gemini 網頁版繪製；未查看、上傳或臨摹原圖。已完成 {M["verification"]["ready_links"]} / 85 個圖片位置。</p><div class="grid">'+''.join(cards)+'</div></html>')
for b in M['batches']:
    src=HERE/'source'/f"{b['id']}.png"
    preview=HERE/'source'/f"{b['id']}-preview.jpg"
    if src.exists() and (not preview.exists() or preview.stat().st_mtime < src.stat().st_mtime):
        im=Image.open(src).convert('RGB');im.thumbnail((1200,850));im.save(preview,quality=88)
print(f'Ready: {M["verification"]["ready_links"]}/85 links')
