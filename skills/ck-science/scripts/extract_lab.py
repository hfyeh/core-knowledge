#!/usr/bin/env python3
"""Extract a Dual-Mode <ck-lab> HTML file into a compact standalone ES Module (.js).

Reads <style data-lab-css>, <template data-lab-html>, and <script type="module" data-lab-js>,
strips <script data-dev-bootstrap>, and emits a single lean ES module:
  export const css = "...";
  export const html = "...";
  // ...mount(root, ctx) module code

Optionally converts a preview PNG to WebP and updates labs_manifest.json for Showroom use.
"""

import argparse
import gzip
import json
import re
from pathlib import Path
from PIL import Image


def extract_tag_inner(text: str, tag: str, attr: str) -> str:
    pattern = re.compile(
        rf"<{tag}\b[^>]*\b{re.escape(attr)}\b[^>]*>([\s\S]*?)</{tag}>",
        re.IGNORECASE,
    )
    m = pattern.search(text)
    if not m:
        raise ValueError(f"Missing <{tag} {attr}> block")
    return m.group(1)


def minify_css(css: str) -> str:
    css = re.sub(r"/\*[\s\S]*?\*/", "", css)
    # Shadow DOM does not match :root; alias :root to :host so theme CSS variables apply.
    css = re.sub(r"(?<![\w-]):root\b", ":host", css)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{}:;,>+~])\s*", r"\1", css)
    css = css.replace(";}", "}")
    return css.strip()


def minify_html(html_str: str) -> str:
    html_str = re.sub(r"<!--[\s\S]*?-->", "", html_str)
    html_str = re.sub(r">\s+<", "><", html_str)
    return html_str.strip()


def extract_lab(
    src_html: Path,
    out_js: Path,
    poster_png: Path | None = None,
    out_webp: Path | None = None,
) -> dict:
    raw = src_html.read_text(encoding="utf-8")
    css = minify_css(extract_tag_inner(raw, "style", "data-lab-css"))
    html_tpl = minify_html(extract_tag_inner(raw, "template", "data-lab-html"))
    js_body = extract_tag_inner(raw, "script", "data-lab-js").strip()

    if "export function mount" not in js_body and "export async function mount" not in js_body:
        raise ValueError(f"{src_html}: data-lab-js must export mount(root, ctx)")

    out_js.parent.mkdir(parents=True, exist_ok=True)
    bundle = (
        f"export const css = {json.dumps(css, ensure_ascii=False)};\n"
        f"export const html = {json.dumps(html_tpl, ensure_ascii=False)};\n"
        f"{js_body}\n"
    )
    out_js.write_text(bundle, encoding="utf-8")

    raw_bytes = len(bundle.encode("utf-8"))
    gz_bytes = len(gzip.compress(bundle.encode("utf-8"), compresslevel=9))

    webp_bytes = None
    if poster_png and out_webp:
        out_webp.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(poster_png) as im:
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGB")
            im.save(out_webp, format="WEBP", quality=85, method=6)
        webp_bytes = out_webp.stat().st_size

    return {
        "src": str(src_html),
        "out_js": str(out_js),
        "raw_bytes": raw_bytes,
        "gzip_bytes": gz_bytes,
        "webp_bytes": webp_bytes,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract Dual-Mode lab HTML into a lean ES module.")
    parser.add_argument("src", type=Path, help="Source Dual-Mode HTML file")
    parser.add_argument("--out", type=Path, required=True, help="Output ES module .js path")
    parser.add_argument("--poster-png", type=Path, help="Optional PNG screenshot to convert to WebP")
    parser.add_argument("--out-webp", type=Path, help="Output WebP poster path")
    args = parser.parse_args()

    stats = extract_lab(args.src, args.out, args.poster_png, args.out_webp)
    print(json.dumps(stats, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
