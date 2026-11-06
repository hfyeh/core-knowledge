"""Publish the completed single-book pilot only after all assets pass checks."""
from pathlib import Path
import html
import json
import re
import runpy

import markdown
from markdown.extensions.toc import slugify_unicode
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = Path(__file__).resolve().parents[3]
runpy.run_path(str(HERE / 'process.py'))
m = json.loads((HERE / 'manifest.json').read_text())
book = ROOT / m['book']
required = ['single-15', 'single-11-v2', 'fix-sheet']
assert all((HERE / 'source' / f'{b}.png').exists() for b in required), 'Final maps/corrections are incomplete'
assert len(m['items']) == 85
assert m['items'][11]['batch'] == 'single-11-v2'
assert all(m['items'][i]['batch'] == 'fix-sheet' for i in [14, 41, 57])
for item in m['items']:
    path = book.parent / item['new_url']
    assert path.exists(), path
    with Image.open(path) as im:
        im.verify()
    assert min(item['size']) >= 300, (path, item['size'])

before = book.read_text()
backup = HERE / 'source' / 'book-before.md'
if not backup.exists():
    backup.write_text(before)
text = backup.read_text()
for item in m['items']:
    assert text.count('](' + item['old_url'] + ')') == 1, item['old_url']
    text = text.replace('](' + item['old_url'] + ')', '](' + item['new_url'] + ')')

# Align the new diagrams and captions with the teaching context.
text = text.replace(
    '這是一張美利堅合眾國全圖。地圖上清楚呈現出美國一共有五十個州。',
    '美利堅合眾國一共有五十個州。下圖用三個區域幫助我們理解：彼此相連的美國本土有四十八州，另外還有阿拉斯加州與夏威夷州。圖中的位置與大小是示意，沒有繪出各州的邊界。')
text = text.replace('美利堅合眾國全圖（五十州）', '美國五十州的位置與數量示意')
text = text.replace('美利堅合眾國全圖，展示出美國五十個州的劃分。',
                    '美國五十州的位置與數量示意：本土相連的四十八州，加上阿拉斯加州與夏威夷州；插圖非按相同比例繪製。')

start = text.index('![色彩艷麗的鳳尾綠咬鵑]')
end = text.index('![秘魯印加古城馬丘比丘]', start)
quetzal = text[start:end]
old_paragraph = '美麗的鳳尾綠咬鵑（Quetzal）也是亞馬遜雨林的常客。綠咬鵑利用堅硬強勁的鳥喙，在腐朽的枯木樹幹上啄出深洞作為育雛的巢穴。牠們身披極為艷麗的赤紅與翠綠羽毛，宛如雨林中的璀璨寶石。'
new_paragraph = '從墨西哥南部到中美洲的雲霧林中，生活著美麗的鳳尾綠咬鵑（Resplendent Quetzal）。雄鳥的羽毛以翠綠與赤紅為主，尾部還拖著長長的綠色飾羽。中美洲在本書的七大洲分類中屬於北美洲。[^quetzal-range]'
assert old_paragraph in quetzal
quetzal = quetzal.replace(old_paragraph, new_paragraph)
text = text[:start] + text[end:]
anchor = '現在我們要啟程前往北方的加拿大！'
assert text.count(anchor) == 1
text = text.replace(anchor, quetzal + anchor)
text = text.replace('4. **南美洲 (South America)**', '4. **北美洲 (North America)**')
text = text.replace('照片裡的孩子們', '圖中的孩子們')
text = text.replace('駱馬（羊駝，Llama）', '駱馬（Llama）')
text = text.replace('生活在亞馬遜雨林深處的亞諾馬米人（Yanomami）孩童。',
                    '亞諾馬米家庭在亞馬遜雨林中整理採集果實的想像示意場景。')
text = text.replace('停車暫借之意', '停車之意')
text = text.replace('馬蹄瀑布與尼加拉瀑布', '尼加拉瀑布中的馬蹄瀑布與美國瀑布')
text = text.replace('氣勢磅礡的馬蹄瀑布（Horseshoe Falls）與尼加拉瀑布。',
                    '尼加拉瀑布中的馬蹄瀑布（Horseshoe Falls）與美國瀑布（American Falls）（示意圖）。')
text = text.replace(
    '加拿大境內有一座名聞遐邇的壯麗瀑布，稱為馬蹄瀑布（Horseshoe Falls）。緊鄰在馬蹄瀑布身旁的，就是位於美國境內的尼加拉瀑布（Niagara Falls）。',
    '尼加拉瀑布（Niagara Falls）位於加拿大與美國交界，由馬蹄瀑布（Horseshoe Falls）、美國瀑布（American Falls）與新娘面紗瀑布（Bridal Veil Falls）三座瀑布組成。[^niagara-falls]')
text = text.replace('**作者**：蘿西・麥考密克（Rosie McCormick）',
                    '**作者**：蘿西・麥考密克（Rosie McCormick）\n\n> **插圖重繪試作**：全書插圖依正文重新設計，使用 Gemini 網頁版繪製。未使用原圖片作為繪圖參考；人物、建築及地圖均為教學示意。')
text += '\n[^quetzal-range]: 棲地校正依據：[Florida Museum 鳳尾綠咬鵑館藏解說](https://www.floridamuseum.ufl.edu/100-years/object/resplendent-quetzal/)。\n\n[^niagara-falls]: 瀑布名稱校正依據：[Niagara Falls National Heritage Area](https://www.discoverniagara.org/natural-phenomenon)。\n'
text = re.sub(r'(^!\[[^\n]+\]\([^\n]+\))[ \t]*\n(?=\*▲)', r'\1\n\n', text, flags=re.M)

links = re.findall(r'!\[([^\]]*)\]\(([^)]+)\)', text)
assert len(links) == 85
assert all(url.startswith('images/CKHG_GK_U1_redrawn/') for _, url in links)
assert not any(item['old_url'] in text for item in m['items'])
assert text.index('![色彩艷麗的鳳尾綠咬鵑]') < text.index('## 第五章：探索南美洲')
for alt, url in links:
    item = next(i for i in m['items'] if i['new_url'] == url)
    item['final_alt'] = alt
book.write_text(text)

body = markdown.markdown(text, extensions=['tables', 'footnotes', 'toc'],
                         extension_configs={'toc': {'slugify': slugify_unicode}})
prefix = '../../../History%20%26%20Geography/Kindergarten/'
body = body.replace('src="images/', 'src="' + prefix + 'images/')
css = '''body{margin:0;background:#f6f2e8;color:#293b37;font:18px/1.95 system-ui,sans-serif}main{max-width:900px;margin:auto;background:#fffdf8;padding:40px 6vw 80px}h1,h2,h3{line-height:1.4;color:#14574d}h1{font-size:36px}h2{font-size:28px;margin-top:72px;padding-top:20px;border-top:2px solid #d9e5d8}img{display:block;max-width:100%;max-height:780px;width:auto;height:auto;margin:25px auto 10px;border-radius:5px}em{font-size:15px;color:#59675f}a{color:#176b60}blockquote{margin:24px 0;padding:12px 20px;background:#edf4ed;border-left:4px solid #54917c;font-size:15px}table{border-collapse:collapse;width:100%;font-size:16px}td,th{padding:12px;border:1px solid #dbe2d7}td img{width:180px;max-height:180px;margin:0 auto}hr{border:0;border-top:1px solid #e5e8dd;margin:42px 0}.footnote{font-size:14px}@media(max-width:600px){body{font-size:17px}main{padding:20px}h1{font-size:28px}h2{font-size:24px}td,th{padding:6px}}'''
(HERE / 'book.html').write_text('<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>探索我們的世界！重繪試作</title><style>' + css + '</style><main>' + body + '</main></html>')
m['status'] = 'complete'
m['verification'].update(image_links=85, ready_links=85, missing_files=0,
                         old_image_links_remaining=0, original_images_viewed=False,
                         final_maps_and_corrections_checked=True)
(HERE / 'manifest.json').write_text(json.dumps(m, ensure_ascii=False, indent=2) + '\n')
print('Published: 85/85 image links; all PNGs decode; zero missing files or original image URLs.')
