#!/usr/bin/env python3
"""Fetch and strictly verify Wikimedia Commons photos for CKSci units.

License gate: ONLY Public domain, PD-*, CC0, CC BY (no SA/NC/ND/fair-use).

Usage:
  python3 skills/ck-science/scripts/fetch_commons_photos.py --config targets.json --out-dir .science-pilot/<unit>/photos
"""

import argparse
import io
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageOps

USER_AGENT = "CoreKnowledgeTaiwanPilot/1.0 (educational science textbook pilot; local research)"

ALLOWED_EXACT = {
    "public domain",
    "cc0",
    "cc by 4.0",
    "cc by 3.0",
    "cc by 2.5",
    "cc by 2.0",
    "cc-by-4.0",
    "cc-by-3.0",
    "cc-by-2.5",
    "cc-by-2.0",
    "cc-zero",
    "pd-us",
    "pd-old",
    "pd-usgov",
    "pd-self",
}


def is_strict_license_ok(short_name: str, license_url: str) -> bool:
    s = (short_name or "").strip().lower()
    u = (license_url or "").strip().lower()
    if not s:
        return False
    for forbidden in ("sa", "nc", "nd", "fair use", "copyright", "non-free", "gfdl", "sharealike", "share-alike"):
        if re.search(rf"(^|[^a-z]){re.escape(forbidden)}([^a-z]|$)", s):
            return False
        if forbidden in u and forbidden != "sa":
            return False
    if "by-sa" in s or "by-sa" in u or "sharealike" in u:
        return False
    if "by-nc" in s or "by-nd" in s or "nc-" in u or "-nd" in u:
        return False
    if s in ALLOWED_EXACT or s.startswith("pd-") or s.startswith("public domain") or s.startswith("cc0") or re.match(r"^cc[- ]by(\s|\d|$)", s):
        return True
    return False


def strip_html(text: str) -> str:
    return re.sub(r"<[^>]+>", "", text or "").strip()


def api_get(params: dict) -> dict:
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for attempt in range(5):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                raw = resp.read().decode("utf-8", errors="replace")
            return json.loads(raw, strict=False)
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 4:
                wait_s = 6 * (attempt + 1)
                print(f"[WAIT] HTTP 429 rate limit, sleeping {wait_s}s...")
                time.sleep(wait_s)
                continue
            raise
    raise RuntimeError("Unreachable")


def search_candidates(query: str) -> list[dict]:
    data = api_get({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": f"filetype:bitmap {query}",
        "gsrnamespace": "6",
        "gsrlimit": "20",
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "1200",
    })
    pages = (data.get("query") or {}).get("pages") or {}
    results = []
    for _, page in pages.items():
        title = page.get("title", "")
        iis = page.get("imageinfo") or []
        if not iis:
            continue
        ii = iis[0]
        if ii.get("mime", "") not in ("image/jpeg", "image/png", "image/webp"):
            continue
        w, h = ii.get("width", 0), ii.get("height", 0)
        if w < 640 or h < 420:
            continue
        ratio = w / max(h, 1)
        if ratio > 2.4 or ratio < 0.6:
            continue
        meta = ii.get("extmetadata") or {}
        lic_short = strip_html((meta.get("LicenseShortName") or {}).get("value", ""))
        lic_url = strip_html((meta.get("LicenseUrl") or {}).get("value", ""))
        if not is_strict_license_ok(lic_short, lic_url):
            continue
        author = strip_html((meta.get("Artist") or {}).get("value", "")) or "Unknown"
        desc_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}"
        thumb_url = ii.get("thumburl") or ii.get("url")
        if not thumb_url:
            continue
        low_title = title.lower()
        if any(bad in low_title for bad in ("diagram", "icon", "logo", "flag", "map", "chart", "svg")):
            continue
        results.append({
            "title": title,
            "license_short": lic_short,
            "license_url": lic_url,
            "author": author[:180],
            "commons_url": desc_url,
            "download_url": thumb_url,
            "orig_width": w,
            "orig_height": h,
        })
    return results


def download_and_normalize(url: str, out_path: Path) -> tuple[int, int]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    img = Image.open(io.BytesIO(data))
    img = ImageOps.exif_transpose(img)
    if img.mode != "RGB":
        img = img.convert("RGB")
    if img.width > 1280:
        new_h = int(img.height * (1280 / img.width))
        img = img.resize((1280, new_h), Image.Resampling.LANCZOS)
    img.save(out_path, format="JPEG", quality=90, optimize=True)
    return img.size


def main() -> None:
    parser = argparse.ArgumentParser(description="Fetch strictly licensed Wikimedia Commons photos.")
    parser.add_argument("--config", required=True, help="JSON list of target photo specs")
    parser.add_argument("--out-dir", required=True, help="Output directory for JPEGs and manifest.json")
    args = parser.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    targets = json.loads(Path(args.config).read_text(encoding="utf-8"))

    manifest = []
    for t in targets:
        chosen = None
        for q in t["queries"]:
            time.sleep(1.5)
            cands = search_candidates(q)
            for cand in cands[:2]:
                time.sleep(2.2)
                verify_data = api_get({
                    "action": "query",
                    "format": "json",
                    "titles": cand["title"],
                    "prop": "imageinfo",
                    "iiprop": "url|extmetadata",
                })
                vpages = list(((verify_data.get("query") or {}).get("pages") or {}).values())
                if not vpages:
                    continue
                vmeta = (vpages[0].get("imageinfo") or [{}])[0].get("extmetadata") or {}
                vshort = strip_html((vmeta.get("LicenseShortName") or {}).get("value", ""))
                vurl = strip_html((vmeta.get("LicenseUrl") or {}).get("value", ""))
                if not is_strict_license_ok(vshort, vurl):
                    continue
                try:
                    w, h = download_and_normalize(cand["download_url"], out_dir / t["filename"])
                    chosen = {
                        "filename": t["filename"],
                        "figure": t.get("figure", ""),
                        "chapter": t.get("chapter", ""),
                        "caption": t.get("caption", ""),
                        "commons_title": cand["title"],
                        "commons_url": cand["commons_url"],
                        "author": cand["author"],
                        "license": vshort,
                        "license_url": vurl,
                        "width": w,
                        "height": h,
                        "query_used": q,
                    }
                    print(f"[OK] {t['filename']} <- {cand['title']} ({vshort}, {w}x{h})")
                    break
                except Exception as e:
                    print(f"[WARN] download failed for {cand['title']}: {e}")
            if chosen:
                break
        if not chosen:
            raise RuntimeError(f"No valid strictly licensed photo found for {t['filename']}")
        manifest.append(chosen)

    (out_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved {len(manifest)} verified photos to {out_dir / 'manifest.json'}")


if __name__ == "__main__":
    main()
