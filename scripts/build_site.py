"""Deterministic, source-read-only Markdown site builder for Cloudflare Workers Static Assets."""
import argparse
import functools
import hashlib
import html
from html.parser import HTMLParser
import http.server
import json
from pathlib import Path
import posixpath
import re
import shutil
import sys
import tempfile
from urllib.parse import quote, unquote, urlsplit, urlunsplit

import markdown
from markdown.extensions.toc import slugify_unicode

SOURCE_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SOURCE_ROOT/'skills/ck-redraw-hg/scripts'))
from workflow import completion_valid, digest, local, verify
import books as ledger_lib

SITE_NAME = 'Core Knowledge 正體中文重繪版'
TAGLINE = '依正文重新繪製插圖的 Core Knowledge 讀本，為孩子打開世界的第一扇窗。'
LICENSE_ROUTE = '/license/'
CC_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant'
ATTRIBUTION = ('This work is based on an original work of the Core Knowledge® Foundation made available under a '
               'Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License. '
               'This does not imply that the Core Knowledge Foundation endorses this adaptation.')
TO_TOP = ('<button class="to-top" type="button" aria-label="回到頁頂" title="回到頁頂" hidden>↑</button>'
          '<script>(()=>{const b=document.querySelector(".to-top");const f=()=>{b.hidden=scrollY<240};'
          'addEventListener("scroll",f,{passive:true});b.onclick=()=>scrollTo({top:0,behavior:"smooth"});f()})()</script>')
SLIDESHOW = ('<div class="lightbox" role="dialog" aria-modal="true" aria-label="幻燈片" hidden>'
             '<img alt=""><p></p><button class="lightbox__prev" type="button" aria-label="上一張">‹</button>'
             '<button class="lightbox__next" type="button" aria-label="下一張">›</button>'
             '<button class="lightbox__close" type="button" aria-label="關閉">×</button></div>'
             '<script>(()=>{const box=document.querySelector(".lightbox"),img=box.querySelector("img"),cap=box.querySelector("p"),'
             'links=[...document.querySelectorAll("[data-slideshow] a")];let i=0,back=null;'
             'const show=n=>{i=(n+links.length)%links.length;const a=links[i],t=a.querySelector("img");img.src=a.href;img.alt=t.alt;'
             'cap.textContent=(i+1)+" / "+links.length+(t.alt?" · "+t.alt:"")};'
             'const close=()=>{box.hidden=true;document.body.style.overflow="";back&&back.focus()};'
             'box.querySelectorAll(".lightbox__prev,.lightbox__next").forEach(b=>b.hidden=links.length<2);'
             'links.forEach((a,n)=>a.addEventListener("click",e=>{e.preventDefault();back=a;show(n);box.hidden=false;'
             'document.body.style.overflow="hidden";box.querySelector(".lightbox__close").focus()}));'
             'box.querySelector(".lightbox__prev").onclick=()=>show(i-1);box.querySelector(".lightbox__next").onclick=()=>show(i+1);'
             'box.querySelector(".lightbox__close").onclick=close;box.addEventListener("click",e=>{if(e.target===box)close()});'
             'addEventListener("keydown",e=>{if(box.hidden)return;if(e.key==="Escape")close();'
             'else if(e.key==="ArrowLeft")show(i-1);else if(e.key==="ArrowRight")show(i+1)})})()</script>')
HISTORY_DIR = 'History & Geography'
HISTORY_ROUTE = '/history-geography/'
SCIENCE_DIR = 'Science'
SCIENCE_ROUTE = '/science/'
# One shelf per subject: its folder (with INDEX.md), route and home-page card text.
SHELVES = [
    {'subject': ledger_lib.HISTORY, 'dir': HISTORY_DIR, 'route': HISTORY_ROUTE, 'css': 'history', 'name': '歷史與地理',
     'eyebrow': 'History &amp; Geography', 'blurb': '古文明、世界地理與美國、台灣歷史。',
     'lede': '從幼兒園到八年級，依單元順序排列的學生讀本、教師手冊與重繪插圖圖庫。'},
    {'subject': 'Science', 'dir': SCIENCE_DIR, 'route': SCIENCE_ROUTE, 'css': 'science', 'name': '科學',
     'eyebrow': 'Science', 'blurb': '物理、生命、地球與太空科學。',
     'lede': '從幼兒園到八年級，依單元順序排列的學生讀本，附圖解、照片與互動實驗。'},
]
# Annotations a Science book still waits on (an asset to add or fix); a published book may carry none.
OPEN_ASSET_NOTE = re.compile(r'<!--\s*(?:figure\b|image(?:-fix)?:|(?:lab|photo|svg)(?:-fix|-anim)?:)')
PUBLIC_IMAGE_SUFFIXES = {'.svg','.jpg','.jpeg','.png','.webp','.gif'}
IMAGE_REF = re.compile(r'!\[([^\]]*)\]\(<?([^)\s>]+)>?\)')
GRADES = {'Kindergarten': ('k', '幼兒園'), **{
    'Grade '+str(n): ('g'+str(n), zh+'年級') for n, zh in enumerate('一二三四五六七八', 1)}}
SEEDLING = (SOURCE_ROOT/'site/seedling.svg').read_text().strip()
# Favicon: the seedling in the brand's deep teal on a #A5DEE4 rounded square.
FAVICON = 'data:image/svg+xml,'+quote(SEEDLING.replace('currentColor','#1f555c').replace(' aria-hidden="true">',
    '><rect x="0" y="0" width="32" height="32" rx="8" fill="#a5dee4" stroke="none"/>',1),safe=' =:/')
FONTS = ('<link rel="icon" href="'+FAVICON+'">'
         '<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700;900&display=swap">')

LICENSE_BODY = (
    '<section class="hero hero--subject"><p class="crumbs"><a href="/">首頁</a><span>›</span><b>版權宣告</b></p>'
    '<p class="eyebrow">Copyright &amp; License</p><h1>版權宣告</h1>'
    '<p class="lede">本站是 Core Knowledge 教材的非官方、非營利正體中文翻譯改作。以下說明原著出處、本站自製內容、授權條款與圖片來源。</p></section>'
    '<article class="prose prose--legal">'
    '<h2>原著與姓名標示</h2>'
    '<p>本站的讀本與教師手冊，翻譯並改編自美國 Core Knowledge® Foundation（核心知識基金會）出版的 '
    'Core Knowledge History and Geography™（CKHG™）與 Core Knowledge Science™（CKSci™）系列（本站自製內容除外，見下節）。'
    '原著由基金會以「創用 CC 姓名標示─非商業性─相同方式分享 4.0 國際」（CC BY-NC-SA 4.0）授權條款公開釋出。</p>'
    '<blockquote lang="en"><p>'+ATTRIBUTION+'</p></blockquote>'
    '<p>中文說明：本作品係根據 Core Knowledge® Foundation 的原創作品改作而成，原作品依創用 CC 姓名標示─非商業性─相同方式分享 4.0 國際授權條款釋出。'
    '這並不表示 Core Knowledge Foundation 認可本改作。</p>'
    '<h2>授權一覽</h2>'
    '<ul><li><strong>文字與插圖</strong>：CC BY-NC-SA 4.0。可以分享、改作；須標示出處、不得商用、改作要用相同授權。</li>'
    '<li><strong>照片</strong>：公眾領域或 CC0，可自由使用。</li>'
    '<li><strong>Core Knowledge 名稱與商標</strong>：屬於基金會，不在授權範圍內。</li>'
    '<li><strong>出處寫法</strong>：翻譯內容標示「Core Knowledge® Foundation 原著，本站翻譯改作」；台灣歷史內容標示本站即可。</li></ul>'
    '<p>本站內容是<strong>翻譯與改作</strong>，並非原著；譯文的任何錯誤或疏漏由本站負責，與基金會無關。'
    '原文教材可於 <a href="https://www.coreknowledge.org/">coreknowledge.org</a> 免費取得。</p>'
    '<h2>本站內容的授權</h2>'
    '<p>本站的中文譯文、重新繪製的插圖（依原著「相同方式分享」的要求），以及本站自行創作的台灣歷史內容（例如《台灣的原住民》，與基金會無關），均以 '
    '<a href="'+CC_URL+'" rel="license">CC BY-NC-SA 4.0</a> 授權釋出。你可以自由分享、重製與改作本站內容，但須遵守下列條件：</p>'
    '<ul><li><strong>姓名標示</strong>：標示原著為 Core Knowledge® Foundation、註明本站為翻譯改作的來源、附上授權條款連結，並說明是否做了修改；'
    '不得以任何方式暗示基金會或本站為你或你的使用方式背書。</li>'
    '<li><strong>非商業性</strong>：不得將本站內容用於商業目的。</li>'
    '<li><strong>相同方式分享</strong>：若你重混、轉換或改作本站內容，必須以相同的授權條款散布你的作品。</li></ul>'
    '<p>若原著的個別檔案標示的是較舊版本的授權條款（例如 3.0 版），該檔案的譯本即適用其原檔所載的授權聲明。</p>'
    '<h2>插圖與照片</h2>'
    '<p>Core Knowledge 的創用 CC 授權只涵蓋基金會自己擁有的內容，不包含原書中向圖庫或其他第三方取得授權的圖片。'
    '因此本站<strong>不收錄原書的任何插圖與照片</strong>：歷史與地理讀本的插圖依正文內容，以 Google Gemini 重新生成繪製，再由人工檢視；科學讀本另有本站製作的圖解與互動實驗。</p>'
    '<p>科學讀本中的照片取自公眾領域（Public Domain）或 CC0 素材，維持其原有狀態，不受本站授權條款限制。</p>'
    '<p>人工智慧生成的插圖，目的是輔助閱讀理解；人物樣貌、服飾、器物與地圖等細節可能與史實有出入，請勿當作史料引用。</p>'
    '<h2>翻譯用語</h2>'
    '<p>譯文用語以《教育部國語小字典》與《教育部重編國語辭典》為依據，採用臺灣通行的正體中文。</p>'
    '<h2>商標</h2>'
    '<p>Core Knowledge®、Core Knowledge Curriculum Series™、Core Knowledge History and Geography™、CKHG™、Core Knowledge Science™ 與 CKSci™ '
    '是 Core Knowledge Foundation 的商標。本站提及這些名稱僅為說明原著出處；本站與 Core Knowledge Foundation 沒有隸屬或合作關係，亦未獲其背書。'
    '書中出現的其他商標與商品名稱僅供說明與教育用途，其權利屬於各自的所有人。</p>'
    '</article>')


def book_id(book):
    return re.sub(r'[^a-z0-9]+', '-', Path(book).stem.lower()).strip('-') + '-' + hashlib.sha256(book.encode()).hexdigest()[:6]


def esc(value):
    return html.escape(str(value), quote=True)


def page(title, body, kind='read'):
    lab_script = '<script type="module" src="/lab-core.js"></script>' if '<ck-lab' in body else ''
    return ('<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>'+esc(title)+'</title>'+FONTS+'<link rel="stylesheet" href="/style.css">'
            '</head><body class="page-'+kind+'"><header class="site-header"><a class="brand" href="/">'
            '<span class="brand__mark">'+SEEDLING+'</span><span class="brand__name">'+SITE_NAME+'</span></a>'
            '<nav class="site-nav"><a href="'+LICENSE_ROUTE+'">版權宣告</a></nav></header>'
            '<main>'+body+'</main><footer class="site-footer"><p><b>'+SITE_NAME+'</b></p>'
            '<p>本站為 Core Knowledge® Foundation 原著的非官方、非營利翻譯改作，以 '
            '<a href="'+CC_URL+'" rel="license">CC BY-NC-SA 4.0</a> 授權釋出。<a href="'+LICENSE_ROUTE+'">版權宣告</a></p>'
            '</footer>'+TO_TOP+lab_script+'</body></html>\n')


def catalog(root, directory=HISTORY_DIR):
    """Read grades and unit order from the subject index; the index is the ordering authority."""
    index = root/directory/'INDEX.md'
    grades = []
    if not index.is_file():
        return grades
    link = re.compile(r'\]\((?:<([^>]+)>|([^)]+))\)')
    for line in index.read_text().splitlines():
        heading = re.match(r'##\s+(Kindergarten|Grade \d)\b', line)
        if heading:
            grades.append({'key': heading[1], 'units': []})
            continue
        cells = [cell.strip() for cell in line.strip().strip('|').split('|')]
        if not grades or len(cells) < 4 or not cells[0].startswith('`'):
            continue
        paths = []
        for cell in cells[2:4]:
            found = link.search(cell)
            paths.append(posixpath.normpath(directory+'/'+(found[1] or unquote(found[2]))) if found else None)
        number = re.search(r'U\s?(\d+)', cells[0])
        grades[-1]['units'].append({
            'title': cells[1], 'sr': paths[0], 'tg': paths[1],
            'number': int(number[1]) if number else len(grades[-1]['units'])+1})
    return grades


class Rewrite(HTMLParser):
    def __init__(self, rewrite):
        super().__init__(convert_charrefs=False)
        self.rewrite, self.parts = rewrite, []

    def handle_starttag(self, tag, attrs):
        result=[]
        for key,value in attrs:
            if key == 'srcset':
                raise ValueError('Normalize srcset into explicit image slots before publishing')
            if value is not None and key in {'src','href','poster','matter-src'}:
                if getattr(self.rewrite, '_supports_lab', False):
                    value=self.rewrite(value, allow_lab_asset=(tag=='ck-lab'))
                else:
                    value=self.rewrite(value)
            result.append(' '+key+('="'+html.escape(value,quote=True)+'"' if value is not None else ''))
        self.parts.append('<'+tag+''.join(result)+'>')

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag,attrs)

    def handle_endtag(self, tag):
        self.parts.append('</'+tag+'>')

    def handle_data(self, data):
        self.parts.append(data)

    def handle_entityref(self, name):
        self.parts.append('&'+name+';')

    def handle_charref(self, name):
        self.parts.append('&#'+name+';')

    def handle_comment(self, data):
        self.parts.append('<!--'+data+'-->')


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids,self.links=set(),[]

    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        for key in ['src','href','poster','matter-src']:
            if attrs.get(key):
                self.links.append(attrs[key])


def check_site(out):
    pages={}
    files=[p for p in out.rglob('*') if p.is_file()]
    if len(files)>20000:
        raise ValueError('Site exceeds the conservative 20,000-file static-assets limit')
    for p in files:
        if p.stat().st_size>25*1024*1024:
            raise ValueError('Static asset exceeds 25 MiB: '+str(p))
        if p.suffix=='.html':
            parser=Links()
            parser.feed(p.read_text())
            pages[p]=parser
    for page_path,parser in pages.items():
        for url in parser.links:
            parts=urlsplit(url)
            if parts.scheme or parts.netloc:
                continue
            path=unquote(parts.path)
            target=(out/path.lstrip('/') if path.startswith('/') else page_path.parent/path).resolve() if path else page_path
            if not target.is_relative_to(out):
                raise ValueError('Link escapes generated site: '+url)
            if target.is_dir():
                target=target/'index.html'
            if not target.is_file():
                raise ValueError('Broken local link in '+str(page_path.relative_to(out))+': '+url)
            if parts.fragment and target in pages and unquote(parts.fragment) not in pages[target].ids:
                raise ValueError('Broken anchor in '+str(page_path.relative_to(out))+': '+url)
    return len(files)


LAB_OR_HEADING = re.compile(r'<h([23])[^>]*\bid="([^"]+)"[^>]*>(.*?)</h\1>|<ck-lab\b[^>]*>.*?</ck-lab>'
                            r'|<p><img\b[^>]*\bsrc="([^"]+)"[^>]*>(?:\s*<em>.*?</em>)?\s*</p>(?:\s*<p><em>.*?</em></p>)?', re.S)
ANIMATED_SVG = re.compile(rb'@keyframes|<animate')


def is_animated_svg(path):
    return path.suffix.lower()=='.svg' and bool(ANIMATED_SVG.search(path.read_bytes()))


def labs_section(book_html, route, animations=frozenset()):
    """Every <ck-lab> and animated diagram (by published URL) of a rendered book, in order, grouped under the
    section heading they sit in, each group linking back to that section."""
    groups, heading = [], None
    for match in LAB_OR_HEADING.finditer(book_html):
        if match[1]:
            heading = (match[2], re.sub(r'<[^>]+>', '', match[3]).strip())
            continue
        if match[4] is not None and match[4] not in animations:
            continue
        if groups and groups[-1][0] == heading:
            groups[-1][1].append(match[0])
        else:
            groups.append((heading, [match[0]]))
    parts = []
    for heading, items in groups:
        title = '<h2>'+heading[1]+'</h2>' if heading else ''
        back = ('<p class="lab-back"><a href="'+route+'#'+html.escape(heading[0], quote=True)+'">在讀本中閱讀這一段 →</a></p>'
                if heading else '')
        parts.append('<section class="lab-entry">'+title+''.join('<div class="lab-item">'+item+'</div>' for item in items)+back+'</section>')
    return parts


def render_markdown(text, rewrite):
    body=markdown.markdown(text,extensions=['tables','footnotes','toc'],extension_configs={'toc':{'slugify':slugify_unicode}})
    renderer=Rewrite(rewrite)
    renderer.feed(body)
    return ''.join(renderer.parts)


def book_header(title, crumb, route, active, has_guide, has_labs=None):
    """Breadcrumb plus the per-book tabs: student reader, teacher guide, then gallery (History) or labs (Science).

    has_labs None means a History book (gallery tab); otherwise the labs tab, disabled when False.
    """
    entries=[('sr','學生讀本',route,True),('tg','教師手冊',route+'tg/',has_guide)]
    if has_labs is None:
        entries.append(('gallery','圖庫',route+'gallery/',True))
    else:
        entries.append(('labs','實驗',route+'labs/',has_labs))
    tabs=[]
    for key,label,target,enabled in entries:
        if not enabled:
            tabs.append('<span class="is-disabled" aria-disabled="true">'+label+'</span>')
        elif key==active:
            tabs.append('<a class="is-active" aria-current="page" href="'+target+'">'+label+'</a>')
        else:
            tabs.append('<a href="'+target+'">'+label+'</a>')
    return ('<div class="book-bar"><p class="crumbs"><a href="/">首頁</a><span>›</span>'+crumb+'<span>›</span><b>'+esc(title)+'</b></p>'
            '<nav class="tabs" aria-label="本書內容">'+''.join(tabs)+'</nav></div>')


def book_card(unit, info):
    unit_label='第 '+str(unit['number'])+' 單元' if unit.get('number') else '讀本'
    title=esc(unit['title'])
    if not info:
        return ('<article class="book is-disabled" aria-disabled="true"><div class="book__cover book__cover--empty"><span>製作中</span></div>'
                '<div class="book__body"><p class="book__unit">'+unit_label+'</p><h3>'+title+'</h3><p class="book__links"><span>尚未上線</span></p></div></article>')
    route=info['route']
    guide='<a href="'+route+'tg/">教師手冊</a>' if info['guide'] else '<span class="is-disabled" aria-disabled="true">教師手冊</span>'
    cover='<img loading="lazy" src="'+info['cover']+'" alt="">' if info.get('cover') else ''
    if info.get('labs') is None:
        last='<a href="'+route+'gallery/">圖庫</a>'
    elif info['labs']:
        last='<a href="'+route+'labs/">實驗</a>'
    else:
        last='<span class="is-disabled" aria-disabled="true">實驗</span>'
    return ('<article class="book"><a class="book__cover" href="'+route+'" tabindex="-1" aria-hidden="true">'+cover+'</a>'
            '<div class="book__body"><p class="book__unit">'+unit_label+'</p><h3><a href="'+route+'">'+title+'</a></h3>'
            '<p class="book__links"><a href="'+route+'">學生讀本</a>'+guide+last+'</p></div></article>')


def book_title(root, book):
    """The first `# ` heading of a book's Markdown, or None when the file or heading is missing."""
    if not book:
        return None
    try:
        path=local(root,book)
    except ValueError:
        return None
    if not path.is_file():
        return None
    heading=re.search(r'^#\s+(.+)',path.read_text(encoding='utf-8'),re.M)
    return heading[1].strip() if heading else None


def science_items(root, book):
    """A Science book's pictures in text order (labs excluded), as (file, label); refuse open asset notes."""
    text=local(root,book).read_text()
    note=OPEN_ASSET_NOTE.search(text)
    if note:
        raise ValueError('Published Science book still has an open asset note: '+book+' ('+text[note.start():note.start()+40].strip()+'…)')
    items,seen=[],set()
    for alt,ref in IMAGE_REF.findall(text):
        if urlsplit(ref).scheme:
            continue
        image=local(root,str(Path(book).parent/unquote(urlsplit(ref).path)))
        # Only pictures inside the book's own folder are published; never other repo files.
        if image.suffix.lower() not in PUBLIC_IMAGE_SUFFIXES or not image.is_relative_to(local(root,str(Path(book).parent))):
            raise ValueError('Published Science book references a non-picture or a file outside its folder: '+book+': '+ref)
        if image in seen:
            continue
        if not image.is_file():
            raise ValueError('Published Science book has a missing picture: '+book+': '+ref)
        seen.add(image)
        items.append((image,alt))
    return items


def build(root,output,preview_manifest=None):
    root,output=Path(root).resolve(),Path(output).resolve()
    if output==root or root.is_relative_to(output):
        raise ValueError('Output must not contain the source repository')
    # Only replace an output directory created by this builder.
    if output.exists() and (not output.is_dir() or not (output/'.site-build').is_file()):
        raise ValueError('Refusing to overwrite an unrelated output directory: '+str(output))
    if preview_manifest:
        manifest=json.loads(local(root,preview_manifest).read_text())
        verify(root,manifest)
        records=[(manifest['book'],ledger_lib.HISTORY,manifest)]
    else:
        # Only documents in state `published` in the shared ledger (docs/books.json) reach the public site.
        ledger=ledger_lib.load(root)['books']
        manifests=ledger_lib.redraw_manifests(root)
        records=[]
        for book,state in ledger.items():
            if state.get('state')!='published' or not ledger_lib.redrawable(state):
                continue
            if ledger_lib.manifest_tracked(state):
                manifest=manifests.get(book,(None,None))[1]
                if not completion_valid(root,book,manifest):
                    raise ValueError('Published book has missing/changed artwork or evidence: '+book)
                records.append((book,state['subject'],manifest))
            else:
                records.append((book,state['subject'],None))
    records.sort(key=lambda r:r[0])
    shelves={shelf['subject']:dict(shelf,grades=catalog(root,shelf['dir']),extra=[]) for shelf in SHELVES}
    # The book's own `# ` heading is its title everywhere on the site; the index title is only a fallback.
    for shelf in shelves.values():
        for grade in shelf['grades']:
            for unit in grade['units']:
                unit['title']=book_title(root,unit['sr']) or unit['title']
    placement={}
    for shelf in shelves.values():
        placement.update({unit['sr']:(shelf,grade,unit) for grade in shelf['grades'] for unit in grade['units']})
    # Books missing from their subject index still publish, in a trailing group.
    for book,subject,_ in records:
        if book not in placement:
            unit={'title':None,'sr':book,'tg':None,'number':None}
            shelves[subject]['extra'].append(unit)
            placement[book]=(shelves[subject],None,unit)
    routes={book:'/books/'+book_id(book)+'/' for book,_,_ in records}
    guides={}
    published_docs=None if preview_manifest else {b for b,e in ledger_lib.load(root)['books'].items() if e.get('state')=='published'}
    for book,_,_ in records:
        guide=placement[book][2]['tg']
        if guide and local(root,guide).is_file() and (published_docs is None or guide in published_docs):
            guides[guide]=routes[book]+'tg/'
    output.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.site-build-',dir=output.parent) as temp:
        out=Path(temp)
        (out/'assets').mkdir()
        (out/'.site-build').write_text('Generated only; no source files.\n')
        # Workers Static Assets: keep builder bookkeeping files out of the upload.
        (out/'.assetsignore').write_text('.site-build\n.assetsignore\n')
        (out/'style.css').write_bytes((SOURCE_ROOT/'site/style.css').read_bytes())
        published={}
        count=0
        for book,subject,manifest in records:
            shelf,grade,unit=placement[book]
            source=local(root,book)
            text=source.read_text()
            heading=re.search(r'^#\s+(.+)',text,re.M)
            title=heading[1].strip() if heading else source.stem
            if unit['title'] is None:
                unit['title']=title
            route=routes[book]
            folder=out/route.lstrip('/')
            folder.mkdir(parents=True)
            asset_urls={}
            cards=[]
            if manifest:
                items=[(local(root,str(Path(book).parent/unquote(urlsplit(item['new_url']).path))),
                        item.get('final_alt',item.get('alt',item.get('brief','')))) for item in manifest['items']]
            else:
                items=science_items(root,book)
            for n,(image,alt) in enumerate(items,1):
                filename=digest(image)+image.suffix.lower()
                destination=out/'assets'/filename
                if not destination.exists():
                    shutil.copyfile(image,destination)
                asset_urls[image]='/assets/'+filename
                label=html.escape(alt or f'插圖 {n}')
                cards.append('<figure><a href="/assets/'+filename+'"><img loading="lazy" src="/assets/'+filename+'" alt="'+label+'"></a><figcaption><b>'+str(n)+'</b>'+label+'</figcaption></figure>')
            def rewrite(url,document=book,allow_lab_asset=False):
                parts=urlsplit(url)
                if parts.scheme or parts.netloc or not parts.path:
                    return url
                target=local(root,str(Path(document).parent/unquote(parts.path)))
                if target in asset_urls:
                    return asset_urls[target]
                if allow_lab_asset and target.is_file() and target.suffix.lower() in {'.js','.mjs','.webp','.png','.jpg','.jpeg','.svg'}:
                    filename=digest(target)+target.suffix.lower()
                    destination=out/'assets'/filename
                    if not destination.exists():
                        shutil.copyfile(target,destination)
                    asset_urls[target]='/assets/'+filename
                    return asset_urls[target]
                relative=target.relative_to(root).as_posix()
                for known in (routes,guides):
                    if relative in known:
                        return urlunsplit(('', '', known[relative],parts.query,parts.fragment))
                raise ValueError('Unpublished local link in '+document+': '+url)
            rewrite._supports_lab = True
            crumb='<a href="'+shelf['route']+'">'+shelf['name']+'</a>'
            if grade:
                slug,label=GRADES[grade['key']]
                crumb+='<span>›</span><a href="'+shelf['route']+'#'+slug+'">'+label+'</a>'
            guide=unit['tg'] if unit['tg'] in guides else None
            book_html=render_markdown(text,rewrite)
            animations={url for path,url in asset_urls.items() if path.suffix.lower()=='.svg' and is_animated_svg(path)}
            labs=labs_section(book_html,route,animations) if subject!=ledger_lib.HISTORY else None
            header=functools.partial(book_header,unit['title'],crumb,route,has_guide=bool(guide),
                                     has_labs=None if labs is None else bool(labs))
            (folder/'index.html').write_text(page(title,header(active='sr')+'<article class="prose">'+book_html+'</article>'))
            if labs:
                (folder/'labs').mkdir()
                (folder/'labs/index.html').write_text(page(title+'｜實驗',header(active='labs')+'<article class="prose prose--labs"><h1>'
                    +html.escape(unit['title'])+'｜實驗</h1><p class="lede">全書的互動實驗與動態圖解，動手試試看。</p>'+''.join(labs)+'</article>'))
            if guide:
                guide_text=local(root,guide).read_text()
                guide_heading=re.search(r'^#\s+(.+)',guide_text,re.M)
                guide_title=guide_heading[1].strip() if guide_heading else unit['title']+'｜教師手冊'
                (folder/'tg').mkdir()
                (folder/'tg/index.html').write_text(page(guide_title,header(active='tg')+'<article class="prose prose--guide">'+render_markdown(guide_text,functools.partial(rewrite,document=guide))+'</article>'))
            if labs is not None:  # Science: the labs tab replaces the gallery
                published[book]={'route':route,'guide':bool(guide),'subject':subject,'labs':bool(labs),
                                 'cover':asset_urls[items[0][0]] if items else None}
                count+=len(items)
                continue
            (folder/'gallery').mkdir()
            (folder/'gallery/index.html').write_text(page(title+'｜圖庫',header(active='gallery')+'<section class="gallery"><h1>'+html.escape(unit['title'])+'｜圖庫</h1><p class="lede">全書 '+str(len(cards))+' 個插圖位置，點擊開啟幻燈片。</p><div class="grid" data-slideshow>'+''.join(cards)+'</div></section>'+SLIDESHOW))
            published[book]={'route':route,'guide':bool(guide),'subject':subject,'cover':asset_urls[items[0][0]] if items else None}
            count+=len(items)

        # Subject pages: every indexed unit by grade; unpublished units render as inert cards.
        # History always has its shelf; another subject gets one once it has a published book.
        cards=[]
        for shelf in shelves.values():
            live_books={b:i for b,i in published.items() if i['subject']==shelf['subject']}
            sections,chips=[],[]
            total=0
            for grade in shelf['grades']:
                slug,label=GRADES[grade['key']]
                live=sum(unit['sr'] in live_books for unit in grade['units'])
                total+=len(grade['units'])
                chips.append('<a href="#'+slug+'">'+label+'</a>')
                sections.append('<section class="grade" id="'+slug+'"><header class="grade__head"><h2>'+label+'</h2>'
                                '<p>已上線 '+str(live)+' / '+str(len(grade['units']))+' 本</p></header><div class="shelf">'
                                +''.join(book_card(unit,live_books.get(unit['sr'])) for unit in grade['units'])+'</div></section>')
            if shelf['extra']:
                total+=len(shelf['extra'])
                sections.append('<section class="grade" id="more"><header class="grade__head"><h2>其他讀本</h2></header><div class="shelf">'
                                +''.join(book_card(unit,live_books[unit['sr']]) for unit in shelf['extra'])+'</div></section>')
            text=('<div class="subject__text"><p class="eyebrow">'+shelf['eyebrow']+'</p><h2>'+shelf['name']+'</h2><p>'+shelf['blurb']+'</p>')
            if shelf['subject']!=ledger_lib.HISTORY and not live_books:
                cards.append('<div class="subject subject--'+shelf['css']+' is-disabled" aria-disabled="true">'+text
                             +'<p class="subject__meta">插圖重繪製作中</p><span class="subject__cta">即將推出</span></div></div>')
                continue
            folder=out/shelf['route'].strip('/')
            folder.mkdir()
            (folder/'index.html').write_text(page(shelf['name']+'｜'+SITE_NAME,
                '<section class="hero hero--subject"><p class="crumbs"><a href="/">首頁</a><span>›</span><b>'+shelf['name']+'</b></p>'
                '<p class="eyebrow">'+shelf['eyebrow']+'</p><h1>'+shelf['name']+'</h1>'
                '<p class="lede">'+shelf['lede']+'</p>'
                +('<nav class="chips" aria-label="快速跳到年級"><span class="chips__label">快速跳到</span>'+''.join(chips)+'</nav>' if chips else '')+'</section>'+''.join(sections),'list'))
            covers=''.join('<img loading="lazy" src="'+info['cover']+'" alt="">' for _,info in sorted(live_books.items())[:8] if info['cover'])
            cards.append('<a class="subject subject--'+shelf['css']+'" href="'+shelf['route']+'">'+text
                         +'<p class="subject__meta">已上線 '+str(len(live_books))+' 本'+('｜共 '+str(total)+' 本' if total else '')+'</p>'
                         '<span class="subject__cta">進入書架 →</span></div><div class="subject__art" aria-hidden="true">'+covers+'</div></a>')

        label=SITE_NAME+('｜本機預覽' if preview_manifest else '')
        (out/'index.html').write_text(page(label,
            '<section class="hero hero--home"><p class="eyebrow">Core Knowledge Curriculum Series</p><h1>'+label+'</h1>'
            '<p class="lede">'+TAGLINE+'</p></section>'
            '<section class="subjects" aria-label="學科">'+''.join(cards)+'</section>','home'))
        (out/LICENSE_ROUTE.strip('/')).mkdir()
        (out/LICENSE_ROUTE.strip('/')/'index.html').write_text(page('版權宣告｜'+SITE_NAME,LICENSE_BODY,'list'))
        (out/'404.html').write_text(page('找不到頁面','<section class="hero"><h1>找不到頁面</h1><p class="lede"><a href="/">返回首頁</a></p></section>','list'))
        if any('<ck-lab' in p.read_text(encoding='utf-8') for p in out.rglob('*.html')):
            (out/'lab-core.css').write_bytes((SOURCE_ROOT/'site/lab-core.css').read_bytes())
            (out/'lab-core.js').write_bytes((SOURCE_ROOT/'site/lab-core.js').read_bytes())
            matter_src = SOURCE_ROOT/'site/vendor/matter.min.js'
            if matter_src.is_file():
                (out/'vendor').mkdir(exist_ok=True)
                (out/'vendor/matter.min.js').write_bytes(matter_src.read_bytes())
        files=check_site(out)
        if output.exists():
            shutil.rmtree(output)
        shutil.move(str(out),str(output))
    return {'books':len(records),'guides':len(guides),'image_slots':count,'files':files,'output':str(output)}


def serve(directory,port):
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(directory))
    with http.server.ThreadingHTTPServer(('127.0.0.1',port),handler) as server:
        print('Serving '+str(directory)+' at http://127.0.0.1:'+str(port)+'/ (Ctrl+C to stop)',flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print()


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo',type=Path,default=SOURCE_ROOT)
    parser.add_argument('--output',type=Path,default=SOURCE_ROOT/'dist')
    parser.add_argument('--preview-manifest',help='Local review only; never used by CI deployment')
    parser.add_argument('--serve',nargs='?',type=int,const=8000,metavar='PORT',help='After building, serve the output locally (default port 8000)')
    args=parser.parse_args()
    result=build(args.repo,args.output,args.preview_manifest)
    print(json.dumps(result,ensure_ascii=False,indent=2))
    if args.serve:
        serve(result['output'],args.serve)


if __name__=='__main__':
    try:
        main()
    except (ValueError,OSError,KeyError) as error:
        print(str(error),file=sys.stderr)
        sys.exit(1)
