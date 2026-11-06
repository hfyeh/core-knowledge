"""Collect only a Gemini download newer than the recorded UI click."""
from pathlib import Path
import json,time,sys
HERE=Path(__file__).resolve().parent
request=json.loads((HERE/'download-request.json').read_text())
for _ in range(35):
    choices=[p for p in Path('/home/sharefun/Downloads').glob('Gemini_Generated_Image_*.png') if p.stat().st_mtime*1000>=request['after'] and not p.with_name(p.name+'.crdownload').exists()]
    if choices:
        p=max(choices,key=lambda x:x.stat().st_mtime)
        from PIL import Image
        try:
            with Image.open(p) as im: im.verify()
        except (OSError,ValueError):time.sleep(1);continue
        target=HERE/'source'/f"{request['batch']}.png"
        target.write_bytes(p.read_bytes())
        m=json.loads((HERE/'manifest.json').read_text())
        b=next(b for b in m['batches'] if b['id']==request['batch'])
        b.update(status='downloaded',conversation=request['url'],downloadFile=p.name)
        (HERE/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
        print(json.dumps({'batch':b['id'],'download':p.name,'bytes':target.stat().st_size}))
        break
    time.sleep(1)
else:
    print('Download not ready; leave Gemini page open and retry collection.',file=sys.stderr);sys.exit(1)
