#!/usr/bin/env python3
"""Turn a Core Knowledge picture-book PDF into translation-ready sources.

  uv run --with pymupdf --with pillow --with numpy python3 ck_pdf.py extract BOOK.pdf WORK \
      --pages 6-45 [--images] [--cover 1] [--keep-text 21] [--mask-corner 6,14] [--box 21=42,305,548,688]
  uv run ... ck_pdf.py split WORK --starts 6,14,20 --unit U6_Computers_All_Around_Us
  uv run ... ck_pdf.py assemble WORK OUT.md --title "中文書名 (English)" --unit U6_... --cover-caption "..."

extract : per page -> WORK/pages/pNN.md (text blocks in reading order + a figure marker
          where artwork sits). Default is TEXT ONLY: the marker is `<!-- figure -->` and no
          image is saved (every book is redrawn later by ck-redraw-hg). With --images it also
          writes WORK/crops/pNN.png (artwork only, text removed) and WORK/sheets/*.png
          (numbered contact sheets: LOOK AT THEM) and the marker is an image link.
split   : groups pages into chapters -> WORK/src/chNN.md (+ WORK/images/chNN_pPP.png with --images)
assemble: WORK/out/chNN.md (translated) -> OUT.md with title, cover, linked TOC.

Why render+crop instead of dumping embedded images: see ../SKILL.md.
Page numbers are PDF pages (1-based). Boxes are PDF points (576x720 pages).
"""
import argparse, glob, os, re, shutil, sys


def pages_arg(spec, n):
    if not spec:
        return list(range(1, n + 1))
    out = []
    for part in spec.split(","):
        if "-" in part:
            a, b = part.split("-"); out += range(int(a), int(b) + 1)
        elif part:
            out.append(int(part))
    return out


def iset(spec):
    return {int(x) for x in spec.split(",") if x} if spec else set()


def has_images(work):
    try:
        return open(os.path.join(work, "mode.txt")).read().strip() == "images"
    except OSError:
        return False


def extract(a):
    import fitz, numpy as np
    from PIL import Image, ImageDraw
    d = fitz.open(a.pdf)
    for sub in ("crops", "pages", "sheets"):
        os.makedirs(os.path.join(a.work, sub), exist_ok=True)
    Z = a.dpi / 72
    keep, corner = iset(a.keep_text), iset(a.mask_corner)
    cover = int(a.cover) if a.cover else None
    boxes = {int(k): tuple(float(x) for x in v.split(",")) for k, v in (s.split("=") for s in a.box or [])}
    done = []
    open(os.path.join(a.work, "mode.txt"), "w").write("images" if a.images else "text")
    for n in sorted(set(pages_arg(a.pages, len(d))) | ({cover} if cover else set())):
        p = d[n - 1]
        blocks = sorted(p.get_text("blocks"), key=lambda b: (round(b[1] / 8), b[0]))
        texts = [(b[:4], " ".join(b[4].split())) for b in blocks if b[4].strip() and not re.fullmatch(r"\d{1,3}|CHAPTER", b[4].strip())]  # drop page numbers / chapter tab
        if n == cover:
            keep.add(n)
        if n not in keep:  # strip text without filling, so only artwork stays
            for b in blocks:
                p.add_redact_annot(fitz.Rect(b[:4]), fill=False)
            p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
        pix = p.get_pixmap(dpi=a.dpi)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        box = boxes.get(n)
        if n == cover and not box:
            box = (37, 0, 576, 720)  # drop the green spine
        if not box:
            arr = np.asarray(im).astype(int)
            x0, x1, y0, y1 = [int(v * Z) for v in (26, 550, 26, 694)]  # inside the page card
            nonwhite = arr[y0:y1, x0:x1].min(axis=2) < 240
            if n in corner:  # chapter-tab quarter circle
                nonwhite[: int(95 * Z) - y0, : int(100 * Z) - x0] = False
            r = np.where(nonwhite.sum(axis=1) >= 25)[0]; c = np.where(nonwhite.sum(axis=0) >= 25)[0]
            if len(r) and len(c):
                box = ((c.min() + x0) / Z, (r.min() + y0) / Z, (c.max() + x0 + 1) / Z, (r.max() + y0 + 1) / Z)
        lines = [f"<!-- pdf page {n} -->"]
        for (bb, t) in texts:
            if n == cover:
                continue
            lines.append(t)
        if box:
            if a.images:
                im.crop(tuple(int(v * Z) for v in box)).save(os.path.join(a.work, "crops", f"p{n:02d}.png"))
                lines.append(f"![](crops/p{n:02d}.png)")
            else:
                lines.append("<!-- figure -->")
            overlap = [t for (bb, t) in texts if box[0] <= (bb[0] + bb[2]) / 2 <= box[2] and box[1] <= (bb[1] + bb[3]) / 2 <= box[3]]
            if overlap and n != cover:
                lines.append("<!-- text overlaps the picture area: captions drawn inside art? decide per block -->")
        open(os.path.join(a.work, "pages", f"p{n:02d}.md"), "w").write("\n\n".join(lines) + "\n")
        done.append(n)
    # contact sheets of the crops (only with --images) (8 per sheet) for a visual check
    files = [os.path.join(a.work, "crops", f"p{n:02d}.png") for n in done if os.path.exists(os.path.join(a.work, "crops", f"p{n:02d}.png"))]
    for s in range(0, len(files), 8):
        sh = Image.new("RGB", (4 * 420, 2 * 520), "white")
        for i, f in enumerate(files[s:s + 8]):
            t = Image.open(f); t.thumbnail((410, 510))
            ImageDraw.Draw(t).text((4, 4), os.path.basename(f)[1:3], fill="red")
            sh.paste(t, ((i % 4) * 420, (i // 4) * 520))
        sh.save(os.path.join(a.work, "sheets", f"sheet{s // 8 + 1}.png"))
    print(f"{len(done)} pages, {len(files)} crops; review {a.work}/sheets/")


def split(a):
    starts = sorted(int(x) for x in a.starts.split(","))
    pages = sorted(int(re.search(r"p(\d+)\.md", f).group(1)) for f in glob.glob(os.path.join(a.work, "pages", "p*.md")))
    cover = int(a.cover) if a.cover else None
    imgs = has_images(a.work)
    os.makedirs(os.path.join(a.work, "src"), exist_ok=True); os.makedirs(os.path.join(a.work, "images"), exist_ok=True)
    ipath = f"images/{a.unit}/"
    for k, st in enumerate(starts):
        en = starts[k + 1] if k + 1 < len(starts) else 10 ** 6
        out = [f"## Chapter {k + 1}: <TITLE>"]
        for n in [p for p in pages if st <= p < en and p != cover]:
            t = open(os.path.join(a.work, "pages", f"p{n:02d}.md")).read()
            def fix(m):
                dst = f"ch{k + 1:02d}_p{n:02d}.png"
                if os.path.exists(os.path.join(a.work, "crops", f"p{n:02d}.png")):
                    shutil.copy(os.path.join(a.work, "crops", f"p{n:02d}.png"), os.path.join(a.work, "images", dst))
                return f"![<ALT>]({ipath}{dst})"
            out.append(re.sub(r"!\[\]\(crops/p\d+\.png\)", fix, t.replace(f"<!-- pdf page {n} -->\n\n", f"<!-- pdf page {n} -->\n")))
        open(os.path.join(a.work, "src", f"ch{k + 1:02d}.md"), "w").write("\n\n".join(out))
    if cover and imgs:
        shutil.copy(os.path.join(a.work, "crops", f"p{cover:02d}.png"), os.path.join(a.work, "images", "cover.png"))
    print(f"{len(starts)} chapters -> {a.work}/src/ ; fill <TITLE> (and <ALT> with --images) and drop non-story pages before translating")


BIG_QUESTION_LABEL = re.compile(
    r'''
    [（(]\s*(?:check\s+for\s+understanding\s*[:：]\s*)?
    [“"]?(?:the\s+)?big\s+questions?[”"]?\s*
    (?:[）):：]|and\s+core\s+vocabulary\s*[）)])
    |
    ^\s*(?:[#>*-]+\s*)*(?:the\s+)?big\s+questions?\s*\**\s*(?:[:：]|$)
    ''',
    re.IGNORECASE | re.VERBOSE,
)
VOCABULARY_LABEL = re.compile(
    r'[（(]\s*vocabulary\s*[）)]'
    r'|^\s*(?:[#>*-]+\s*)*vocabulary\s*\**\s*(?:[:：]|$)',
    re.IGNORECASE,
)


def assemble(a):
    def zh(n):  # 1 -> 一, 10 -> 十, 16 -> 十六, 20 -> 二十
        d = "零一二三四五六七八九"
        return d[n] if n < 10 else ("十" if n == 10 else "十" + d[n % 10] if n < 20 else d[n // 10] + "十" + (d[n % 10] if n % 10 else ""))
    heads, body = [], []
    for f in sorted(glob.glob(os.path.join(a.work, "out", "ch*.md"))):
        k = int(re.search(r"ch(\d+)", f).group(1))
        t = open(f).read()
        for line_number, line in enumerate(t.splitlines(), start=1):
            if BIG_QUESTION_LABEL.search(line):
                raise SystemExit(
                    f'{f}:{line_number}: translate the teaching label as 核心問題 and omit the English.'
                )
            if VOCABULARY_LABEL.search(line):
                raise SystemExit(
                    f'{f}:{line_number}: translate the teaching label as 詞彙 and omit the English.'
                )
        t = t.strip()
        t = re.sub(r"^## 第\d+章", f"## 第{zh(k)}章", t)
        lines = t.split("\n")
        for i, l in enumerate(lines):  # hard breaks between consecutive italic caption lines
            if l.startswith("*") and l.endswith("*") and i + 1 < len(lines) and lines[i + 1][:1] in ("*", "!"):
                lines[i] = l + "  "
        heads.append(lines[0][3:]); body.append("\n".join(lines))
    anchor = lambda h: re.sub(r"[^\w\- ]", "", h).lower().replace(" ", "-")
    toc = "\n".join(f"- [{h}](#{anchor(h)})" for h in heads)
    cover = f"![封面](images/{a.unit}/cover.png)\n\n*{a.cover_caption}*" if has_images(a.work) else "<!-- figure: cover -->"
    md = f"# {a.title}\n\n{cover}\n\n---\n\n## 目錄\n\n{toc}\n\n---\n\n" + "\n\n---\n\n".join(body) + "\n"
    open(a.out, "w").write(md)
    base = os.path.dirname(os.path.abspath(a.out)); bad = [p for p in re.findall(r"\]\((images/[^)]+)\)", md) if not os.path.exists(os.path.join(base, p))]
    print(f"{len(heads)} chapters, {len(re.findall('!\\[', md))} images; missing: {bad or 'none'}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("extract"); s.add_argument("pdf"); s.add_argument("work")
    s.add_argument("--pages"); s.add_argument("--cover"); s.add_argument("--keep-text"); s.add_argument("--mask-corner")
    s.add_argument("--images", action="store_true", help="also crop artwork to PNG (default: text only)"); s.add_argument("--box", action="append"); s.add_argument("--dpi", type=int, default=200); s.set_defaults(fn=extract)
    s = sp.add_parser("split"); s.add_argument("work"); s.add_argument("--starts", required=True); s.add_argument("--unit", required=True)
    s.add_argument("--cover"); s.set_defaults(fn=split)
    s = sp.add_parser("assemble"); s.add_argument("work"); s.add_argument("out"); s.add_argument("--title", required=True)
    s.add_argument("--unit", required=True); s.add_argument("--cover-caption", default="▲ 封面"); s.set_defaults(fn=assemble)
    a = ap.parse_args(); a.fn(a)


if __name__ == "__main__":
    sys.exit(main())
