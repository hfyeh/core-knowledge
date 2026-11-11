#!/usr/bin/env python3
"""Convert one book's final artwork to WebP and repoint its Markdown and manifest."""
import argparse
import json
from pathlib import Path
import sys
from urllib.parse import quote, unquote, urlsplit

from workflow import REGISTRY, digest, dump, local, verify

QUALITY = 90


def encode(source, target, quality):
    from PIL import Image
    with Image.open(source) as image:
        image.load()
        if image.mode not in ('RGB', 'RGBA'):
            image = image.convert('RGBA' if 'A' in image.mode or 'transparency' in image.info else 'RGB')
        if image.mode == 'RGBA' and image.getextrema()[3][0] == 255:
            image = image.convert('RGB')
        size = image.size
        image.save(target, 'WEBP', quality=quality, method=4)
    with Image.open(target) as written:
        if written.size != size:
            raise ValueError('WebP dimensions differ from the source: ' + str(target))


def replace_strings(value, mapping):
    """Repoint every manifest string that is exactly one of the converted URLs or paths."""
    if isinstance(value, dict):
        return {key: replace_strings(item, mapping) for key, item in value.items()}
    if isinstance(value, list):
        return [replace_strings(item, mapping) for item in value]
    return mapping.get(value, value) if isinstance(value, str) else value


def convert(root, manifest_rel, quality=QUALITY):
    manifest_path = local(root, manifest_rel)
    manifest = json.loads(manifest_path.read_text())
    book = manifest['book']
    book_path = local(root, book)
    urls = {}
    for item in manifest['items']:
        url = item.get('new_url')
        if not url or urlsplit(url).path.lower().endswith('.webp') or url in urls:
            continue
        if not item.get('sha256'):
            raise ValueError('Convert only accepted artwork; missing hash for ' + item.get('slot_id', url))
        urls[url] = url[:url.rindex('.')] + '.webp'
    if not urls:
        return {'book': book, 'converted': 0, 'state': 'already WebP'}
    text = book_path.read_text()
    mapping, hashes, before, after, sources = {}, {}, 0, 0, []
    for old, new in urls.items():
        source = local(root, str(Path(book).parent / unquote(urlsplit(old).path)))
        target = source.with_suffix('.webp')
        encode(source, target, quality)
        before += source.stat().st_size
        after += target.stat().st_size
        hashes[new] = digest(target)
        mapping[old] = new
        mapping[source.relative_to(root).as_posix()] = target.relative_to(root).as_posix()
        # Markdown may spell the same URL raw or percent-encoded.
        for spelling in {old, unquote(old), quote(unquote(old), safe='/')}:
            text = text.replace(spelling, new if spelling == old else spelling[:spelling.rindex('.')] + '.webp')
        sources.append(source)
    manifest = replace_strings(manifest, mapping)
    for item in manifest['items']:
        if item.get('new_url') in hashes:
            item['sha256'] = hashes[item['new_url']]
    manifest['artwork_format'] = {'format': 'webp', 'quality': quality}
    book_path.write_text(text)
    dump(manifest_path, manifest)
    try:
        result = verify(root, manifest)
    except ValueError:
        raise ValueError('Book references do not match the converted artwork; sources kept for inspection: ' + book)
    for source in sources:
        source.unlink()
    # A book already recorded as done keeps its registry hashes in step with the new files.
    registry_path = root / REGISTRY
    recorded = False
    if registry_path.exists():
        registry = json.loads(registry_path.read_text())
        entry = registry.get('books', {}).get(book)
        if entry and entry.get('book_sha256'):
            entry.update(book_sha256=digest(book_path), manifest_sha256=digest(manifest_path))
            dump(registry_path, registry)
            recorded = True
    return {'book': book, 'converted': len(urls), 'slots': result['images'], 'bytes_before': before, 'bytes_after': after,
            'registry_hashes_updated': recorded,
            'commit_trailers': [f'Redraw-Book: {book}', f"Redraw-Run: {manifest['run_id']}"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, default=Path.cwd())
    parser.add_argument('--manifest', required=True)
    parser.add_argument('--quality', type=int, default=QUALITY)
    args = parser.parse_args()
    print(json.dumps(convert(args.repo.resolve(), args.manifest, args.quality), ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
