"""Deterministic, source-read-only Markdown site builder for Cloudflare Pages."""
import argparse
import hashlib
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import posixpath
import re
import shutil
import sys
import tempfile
from urllib.parse import unquote, urlsplit, urlunsplit

import markdown
from markdown.extensions.toc import slugify_unicode

SOURCE_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SOURCE_ROOT/'skills/core-knowledge-redraw/scripts'))
from workflow import REGISTRY, completion_valid, digest, local, verify


def book_id(book):
    return re.sub(r'[^a-z0-9]+', '-', Path(book).stem.lower()).strip('-') + '-' + hashlib.sha256(book.encode()).hexdigest()[:6]


def page(title, body):
    return ('<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>'+html.escape(title)+'</title><link rel="stylesheet" href="/style.css">'
            '</head><body><nav><a href="/">Core Knowledge 正體中文版</a></nav><main>'+body+'</main></body></html>\n')


class Rewrite(HTMLParser):
    def __init__(self, rewrite):
        super().__init__(convert_charrefs=False)
        self.rewrite, self.parts = rewrite, []

    def handle_starttag(self, tag, attrs):
        result=[]
        for key,value in attrs:
            if key == 'srcset':
                raise ValueError('Normalize srcset into explicit image slots before publishing')
            if value is not None and key in {'src','href'}:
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
        for key in ['src','href']:
            if attrs.get(key):
                self.links.append(attrs[key])


def check_site(out):
    pages={}
    files=[p for p in out.rglob('*') if p.is_file()]
    if len(files)>20000:
        raise ValueError('Site exceeds the conservative 20,000-file Pages upload limit')
    for p in files:
        if p.stat().st_size>25*1024*1024:
            raise ValueError('Pages asset exceeds 25 MiB: '+str(p))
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
        records=[(manifest['book'],manifest)]
    else:
        registry=json.loads((root/REGISTRY).read_text())
        records=[]
        for book,entry in registry['books'].items():
            if entry.get('status')!='complete':
                continue
            if not completion_valid(root,book,entry):
                raise ValueError('Completed book has missing/changed artwork or evidence: '+book)
            records.append((book,json.loads(local(root,entry['manifest']).read_text())))
    records.sort(key=lambda r:r[0])
    routes={book:'/books/'+book_id(book)+'/' for book,_ in records}
    output.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.site-build-',dir=output.parent) as temp:
        out=Path(temp)
        (out/'assets').mkdir()
        (out/'.site-build').write_text('Generated only; no source files.\n')
        (out/'style.css').write_bytes((SOURCE_ROOT/'site/style.css').read_bytes())
        homepage=[]
        count=0
        for book,manifest in records:
            source=local(root,book)
            text=source.read_text()
            heading=re.search(r'^#\s+(.+)',text,re.M)
            title=heading[1].strip() if heading else source.stem
            route=routes[book]
            folder=out/route.lstrip('/')
            folder.mkdir(parents=True)
            asset_urls={}
            cards=[]
            for n,item in enumerate(manifest['items'],1):
                image=local(root,str(Path(book).parent/unquote(urlsplit(item['new_url']).path)))
                filename=digest(image)+image.suffix.lower()
                destination=out/'assets'/filename
                if not destination.exists():
                    shutil.copyfile(image,destination)
                asset_urls[image]='/assets/'+filename
                label=html.escape(item.get('final_alt',item.get('alt',item.get('brief',f'插圖 {n}'))))
                cards.append('<figure><img loading="lazy" src="/assets/'+filename+'" alt="'+label+'"><figcaption>'+str(n)+'. '+label+'</figcaption></figure>')
            def rewrite(url):
                parts=urlsplit(url)
                if parts.scheme or parts.netloc or not parts.path:
                    return url
                target=local(root,str(Path(book).parent/unquote(parts.path)))
                if target in asset_urls:
                    return asset_urls[target]
                relative=target.relative_to(root).as_posix()
                if relative in routes:
                    return urlunsplit(('', '', routes[relative],parts.query,parts.fragment))
                raise ValueError('Unpublished local link in '+book+': '+url)
            body=markdown.markdown(text,extensions=['tables','footnotes','toc'],extension_configs={'toc':{'slugify':slugify_unicode}})
            renderer=Rewrite(rewrite)
            renderer.feed(body)
            (folder/'index.html').write_text(page(title,'<p><a href="gallery/">插圖總覽</a></p>'+''.join(renderer.parts)))
            (folder/'gallery').mkdir()
            (folder/'gallery/index.html').write_text(page(title+'｜插圖總覽','<h1>'+html.escape(title)+'｜插圖總覽</h1><p><a href="'+route+'">閱讀全書</a></p><div class="grid">'+''.join(cards)+'</div>'))
            homepage.append('<li><a href="'+route+'">'+html.escape(title)+'</a> · <a href="'+route+'gallery/">插圖總覽</a></li>')
            count+=len(manifest['items'])
        label='Core Knowledge 正體中文版'+('｜本機預覽' if preview_manifest else '')
        (out/'index.html').write_text(page(label,'<h1>'+label+'</h1><p>插圖依正文重新繪製的讀本。</p><ul>'+''.join(homepage)+'</ul>'))
        (out/'404.html').write_text(page('找不到頁面','<h1>找不到頁面</h1><p><a href="/">返回讀本目錄</a></p>'))
        files=check_site(out)
        if output.exists():
            shutil.rmtree(output)
        shutil.move(str(out),str(output))
    return {'books':len(records),'image_slots':count,'files':files,'output':str(output)}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo',type=Path,default=SOURCE_ROOT)
    parser.add_argument('--output',type=Path,default=SOURCE_ROOT/'dist')
    parser.add_argument('--preview-manifest',help='Local review only; never used by CI deployment')
    args=parser.parse_args()
    print(json.dumps(build(args.repo,args.output,args.preview_manifest),ensure_ascii=False,indent=2))


if __name__=='__main__':
    try:
        main()
    except (ValueError,OSError,KeyError) as error:
        print(str(error),file=sys.stderr)
        sys.exit(1)
