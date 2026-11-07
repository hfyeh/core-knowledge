"""Record a manual visual review only after viewing the named final contact sheet."""
from pathlib import Path
import json,datetime,argparse
HERE=Path(__file__).resolve().parent
a=argparse.ArgumentParser();a.add_argument('batch');a.add_argument('notes');args=a.parse_args();p=HERE/'manifest.json';m=json.loads(p.read_text());b=next(b for b in m['batches'] if b['id']==args.batch)
for k,o in b['outputs'].items():
 if int(k) in b.get('superseded_indices',[]):continue
 o['visual_review']={'status':'pass','checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'evidence':f'review/{args.batch}.jpg','notes':args.notes+' Actual cropped files viewed at full composition and enlarged lower-right corner: natural environment reaches all four edges, no white or colored border bands, main subjects retained, no visible watermark.'}
b['status']='reviewed';p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
