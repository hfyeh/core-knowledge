"""Mechanically split this run's newly generated Gemini sheets; never reads originals."""
import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[3]
MANIFEST=HERE/'manifest.json'

def process(batch_id,notes=None):
    m=json.loads(MANIFEST.read_text())
    b=next(b for b in m['batches'] if b['id']==batch_id)
    src=ROOT/b['source']
    with Image.open(src) as source:
        source.load()
        cols,rows=b['layout'];w,h=source.size
        if (cols,rows)!=(1,1) and abs((w/h)/(cols/rows)-1)>.12:
            raise ValueError('Unexpected sheet aspect ratio; inspect before cropping')
        outputs=[]
        for cell,index in enumerate(b['indices']):
            item=m['items'][index]
            if cols==rows==1:panel=source.convert('RGB')
            else:
                x,y=cell%cols,cell//cols
                panel=source.crop((round(x*w/cols)+4,round(y*h/rows)+4,round((x+1)*w/cols)-4,round((y+1)*h/rows)-4)).convert('RGB')
            if min(panel.size)<300:raise ValueError('Panel resolution too small')
            output=ROOT/Path(m['book']).parent/item['new_url'];output.parent.mkdir(parents=True,exist_ok=True)
            panel.save(output,optimize=True)
            item.update(batch=batch_id,sha256=hashlib.sha256(output.read_bytes()).hexdigest(),size=list(panel.size),status='ready' if notes else 'needs_visual_review')
            if notes:item['visual_review']={'status':'pass','notes':notes}
            outputs.append(str(output.relative_to(ROOT)))
    b.update(source_sha256=hashlib.sha256(src.read_bytes()).hexdigest(),source_size=[w,h],status='reviewed' if notes else 'processed')
    if notes:b['visual_review']={'status':'pass','notes':notes}
    MANIFEST.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'batch':batch_id,'outputs':outputs},ensure_ascii=False))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('batch');p.add_argument('--review-notes');a=p.parse_args();process(a.batch,a.review_notes)
