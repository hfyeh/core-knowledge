#!/usr/bin/env python3
"""
Workflow orchestrator for Core Knowledge Translation (ck-extract-trans).
Follows the single-book completion model:
  next -> start -> chunked translation via Herdr worker -> assemble -> validate -> done.
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

def find_pdf_for_md(md_path, root=ROOT):
    md_path = Path(md_path)
    base = md_path.name
    clean_base = re.sub(r'\.pdf\.md$', '', base)
    clean_base = re.sub(r'\.md$', '', clean_base)
    
    subject_dir = 'History & Geography' if 'History & Geography' in str(md_path) else 'Science'
    grade_dir = md_path.parent.name
    
    grade_candidates = list((root / 'raw' / subject_dir / grade_dir).glob('*.pdf'))
    if not grade_candidates:
        grade_candidates = list((root / 'raw' / subject_dir).glob('**/*.pdf'))
        
    is_tg = bool(re.search(r'[-_]tg[-_.]', clean_base + '.', re.I))
    is_sr = bool(re.search(r'[-_](?:sr|sb)[-_.]', clean_base + '.', re.I))
    
    filtered = []
    for c in grade_candidates:
        c_name = c.stem.lower()
        c_is_tg = '_tg' in c_name or '-tg' in c_name
        c_is_sr = '_sr' in c_name or '-sr' in c_name or '_sb' in c_name or '-sb' in c_name or 'reader' in c_name
        if is_tg and c_is_tg:
            filtered.append(c)
        elif is_sr and c_is_sr:
            filtered.append(c)
        elif not is_tg and not is_sr:
            filtered.append(c)
            
    if not filtered:
        filtered = grade_candidates
        
    u_match = re.search(r'u(\d+)', clean_base.lower())
    target_unit = u_match.group(1) if u_match else None
    
    target_words = set(re.findall(r'[a-z]{4,}', clean_base.lower()))
    target_words.difference_update({'ckhg', 'cksci', 'grade'})
    
    best_c = None
    best_score = -1
    for c in filtered:
        score = 0
        c_name = c.stem.lower()
        if target_unit:
            c_u_match = re.search(r'u(\d+)', c_name)
            if c_u_match and c_u_match.group(1) == target_unit:
                score += 50
        for tw in target_words:
            if tw in c_name:
                score += 20
        if score > best_score:
            best_score = score
            best_c = c
            
    return best_c

def get_book_slug(book_path):
    stem = Path(book_path).stem
    clean = re.sub(r'[^a-zA-Z0-9]+', '-', stem).strip('-').lower()
    h = hashlib.sha256(str(book_path).encode()).hexdigest()[:6]
    return f"{clean}-{h}"

def cmd_next(args):
    """
    Find the next book that needs translation or repair.
    Prioritizes:
      1. In-progress run in .ck-trans/
      2. Student Readers currently marked as '摘要/節錄' (Audit failures)
      3. Unstarted books
    Order: Science Kindergarten -> Grade 8, then H&G Kindergarten -> Grade 8.
    """
    work_base = ROOT / ".ck-trans"
    if work_base.exists():
        for d in sorted(work_base.iterdir()):
            if d.is_dir() and (d / "manifest.json").exists():
                manifest = json.loads((d / "manifest.json").read_text(encoding="utf-8"))
                if not manifest.get("assembled", False):
                    return {
                        "status": "RESUME_IN_PROGRESS",
                        "book": manifest.get("target_md"),
                        "work_dir": str(d.relative_to(ROOT)),
                        "pending_chunks": [c["name"] for c in manifest.get("chunks", []) if c.get("status") != "translated"]
                    }
                    
    # Read official translation registry
    reg_file = ROOT / "docs/translation/registry.json"
    if reg_file.exists():
        reg_data = json.loads(reg_file.read_text(encoding="utf-8"))
        books_dict = reg_data.get("books", {})
        # Prioritize Student Readers marked as uncompleted
        sr_candidates = [
            (path, info) for path, info in books_dict.items()
            if info.get("status") == "uncompleted" and not bool(re.search(r'[-_]tg[-_.]', path + '.', re.I))
        ]
        if sr_candidates:
            # Sort Science first, then by grade order
            grade_order = {
                'Kindergarten': 0, 'Grade 1': 1, 'Grade 2': 2, 'Grade 3': 3,
                'Grade 4': 4, 'Grade 5': 5, 'Grade 6': 6, 'Grade 7': 7, 'Grade 8': 8
            }
            sr_candidates.sort(key=lambda x: (
                0 if "Science" in x[0] else 1,
                grade_order.get(x[1].get("grade"), 99),
                x[0]
            ))
            path, info = sr_candidates[0]
            return {
                "status": "NEXT_NEEDS_TRANSLATION",
                "book": path,
                "current_status": info.get("audit_verdict"),
                "ratio": info.get("ratio"),
                "reason": "Registry marked as uncompleted / needs retranslation"
            }
                
    return {"status": "ALL_DONE", "message": "All books pass complete translation check."}

def sync_index_completion(book_path, root=ROOT):
    """
    If book_path was marked as '未完成' in its parent or subject INDEX.md,
    revert it back to completed form [學生讀本](...).
    """
    target_name = Path(book_path).name
    parent_index = (root / book_path).parent / "INDEX.md"
    subject_index = root / Path(book_path).parts[0] / "INDEX.md"
    
    indices_to_check = [p for p in (parent_index, subject_index) if p.is_file()]
    for idx in indices_to_check:
        text = idx.read_text(encoding="utf-8")
        # Pattern like [學生讀本（未完成）](target_name) or [學生讀本（未完成）](<target_name>)
        pattern = re.compile(r'\[學生讀本（未完成）\]\((<?(?:[^)]*/)?' + re.escape(target_name) + r'>?)\)')
        if pattern.search(text):
            new_text = pattern.sub(r'[學生讀本](\1)', text)
            idx.write_text(new_text, encoding="utf-8")

def update_translation_registry(book_path, val_result, root=ROOT):
    reg_file = root / "docs/translation/registry.json"
    if not reg_file.is_file():
        return
    reg_data = json.loads(reg_file.read_text(encoding="utf-8"))
    books = reg_data.setdefault("books", {})
    key = str(book_path)
    
    info = books.get(key, {})
    info["status"] = "complete"
    info["audit_verdict"] = "PASS_COMPLETE"
    if "chinese_chars" in val_result:
        info["chinese_chars"] = val_result["chinese_chars"]
    if "pdf_words" in val_result:
        info["pdf_words"] = val_result["pdf_words"]
    if "ratio" in val_result:
        info["ratio"] = val_result["ratio"]
    books[key] = info
    
    reg_data["complete_count"] = sum(1 for b in books.values() if b.get("status") == "complete")
    reg_data["summary_count"] = sum(1 for b in books.values() if b.get("status") == "uncompleted")
    reg_file.write_text(json.dumps(reg_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

def cmd_start(args):
    """
    Start extraction and workspace setup for a specific book.
    """
    book_path = Path(args.book)
    if not (ROOT / book_path).exists():
        return {"error": f"Book markdown file not found: {book_path}"}

    # State machine gate: check if already complete unless --force
    reg_file = ROOT / "docs/translation/registry.json"
    if reg_file.exists() and not getattr(args, "force", False):
        reg_data = json.loads(reg_file.read_text(encoding="utf-8"))
        book_info = reg_data.get("books", {}).get(str(book_path))
        if book_info and book_info.get("status") == "complete":
            return {
                "error": f"Book '{book_path}' is already marked as 'complete' in translation registry. Pass --force to re-translate.",
                "status": "ALREADY_COMPLETE"
            }
        
    pdf_path = find_pdf_for_md(book_path, root=ROOT)
    if not pdf_path:
        return {"error": f"Could not find matching raw PDF for {book_path}"}
        
    slug = get_book_slug(book_path)
    work_dir = ROOT / ".ck-trans" / slug
    work_dir.mkdir(parents=True, exist_ok=True)
    
    # Determine target image destination
    # e.g. Science/Grade 4/images/U1_Energy_Transfer/
    subject_dir = book_path.parent
    unit_match = re.search(r'(U\d+[^_.]*)', book_path.name)
    unit_folder = unit_match.group(1) if unit_match else "images"
    image_dest_rel = f"images/{unit_folder}"
    
    # Run extract.py
    extract_script = Path(__file__).parent / "extract.py"
    cmd = [
        "uv", "run", "--with", "pymupdf4llm",
        "python3", str(extract_script),
        "--pdf", str(pdf_path),
        "--work-dir", str(work_dir),
        "--image-dest", image_dest_rel
    ]
    subprocess.check_call(cmd)
    
    # Update manifest with target md info
    manifest_path = work_dir / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    manifest["target_md"] = str(book_path)
    manifest["slug"] = slug
    manifest["image_dest_rel"] = image_dest_rel
    manifest["assembled"] = False
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    
    return {
        "status": "STARTED",
        "book": str(book_path),
        "pdf": str(pdf_path.relative_to(ROOT)),
        "work_dir": str(work_dir.relative_to(ROOT)),
        "chunks_count": len(manifest["chunks"]),
        "chunks": [c["source_filename"] for c in manifest["chunks"]],
        "images_extracted": manifest["images_count"]
    }

def cmd_assemble(args):
    """
    Assemble all translated chunks (*.md) into the final target Markdown file,
    copy images to final directory, and run validation.
    """
    book_path = Path(args.book)
    slug = get_book_slug(book_path)
    work_dir = ROOT / ".ck-trans" / slug
    manifest_path = work_dir / "manifest.json"
    if not manifest_path.exists():
        return {"error": f"Manifest not found in {work_dir}"}
        
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    chunks = manifest.get("chunks", [])
    chunk_dir = work_dir / "chunks"
    
    assembled_parts = []
    missing_chunks = []
    for c in chunks:
        target_filename = c.get("target_filename") or f"{c['name']}.zh.md"
        target_path = chunk_dir / target_filename
        if not target_path.exists():
            # Fallback to check without .zh or default .md
            alt_path = chunk_dir / f"{c['name']}.md"
            if alt_path.exists():
                target_path = alt_path
            else:
                missing_chunks.append(target_filename)
                continue
                
        assembled_parts.append(target_path.read_text(encoding="utf-8").strip())
            
    if missing_chunks:
        return {
            "status": "INCOMPLETE",
            "missing_translated_chunks": missing_chunks
        }
        
    # Copy extracted images to target book's image directory
    image_dest_rel = manifest.get("image_dest_rel", "images")
    final_img_dir = (ROOT / book_path.parent / image_dest_rel).resolve()
    final_img_dir.mkdir(parents=True, exist_ok=True)
    
    src_img_dir = work_dir / "images"
    copied_images = 0
    if src_img_dir.exists():
        for img in src_img_dir.glob("*.png"):
            dest_img = final_img_dir / img.name
            dest_img.write_bytes(img.read_bytes())
            copied_images += 1
            
    # Combine chunks: title (from front_matter chunk) + TOC (from ## headings) + chapters
    title_line = ""
    if chunks and chunks[0].get("name") == "front_matter" and assembled_parts:
        fm = assembled_parts.pop(0)
        for l in fm.splitlines():
            l = l.strip().lstrip("#").strip()
            if l and not l.startswith("<!--"):
                title_line = f"# {l}"
                break
    body = "\n\n---\n\n".join(assembled_parts)
    # rewrite work-dir image links to final relative path, strip leftover noise
    body = re.sub(r'\(\.ck-trans/[^/)]*/images/', f'({image_dest_rel}/', body)
    body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
    body = re.sub(r'<br\s*/?>', ' ', body)
    body = re.sub(r'\n{3,}', '\n\n', body)
    headings = re.findall(r'^##\s+(.+)$', body, flags=re.M)
    toc = "## 目錄\n\n" + "\n".join(
        f"- [{h}](#{re.sub(r'[\\s：:，,？?！!（）()]', '', h)})" for h in headings)
    head = "\n\n".join(x for x in (title_line, toc) if x)
    full_translated_md = head + "\n\n---\n\n" + body.strip() + "\n"
    target_md_path = ROOT / book_path
    target_md_path.write_text(full_translated_md, encoding="utf-8")
    
    # Run validation
    val_script = Path(__file__).parent / "validate.py"
    pdf_path = manifest["pdf_path"]
    val_cmd = [sys.executable, str(val_script), "--pdf", pdf_path, "--md", str(target_md_path),
               "--source-md", str(work_dir / "extracted_clean.md")]
    val_proc = subprocess.run(val_cmd, capture_output=True, text=True)
    
    val_result = {}
    try:
        val_result = json.loads(val_proc.stdout)
    except Exception:
        val_result = {"raw_output": val_proc.stdout, "stderr": val_proc.stderr}
        
    manifest["assembled"] = True
    manifest["validation"] = val_result
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    
    # State machine transition: if validation passed, mark complete and sync INDEX.md
    if val_result.get("status") == "PASS" or val_result.get("verdict") == "PASS_COMPLETE":
        update_translation_registry(book_path, val_result)
        sync_index_completion(book_path)
    
    return {
        "status": "ASSEMBLED",
        "book": str(book_path),
        "target_md": str(target_md_path),
        "images_copied": copied_images,
        "validation": val_result
    }

def main():
    parser = argparse.ArgumentParser(description="Workflow coordinator for ck-extract-trans.")
    subparsers = parser.add_subparsers(dest="command", required=True)
    
    subparsers.add_parser("next", help="Find next book to translate")
    
    p_start = subparsers.add_parser("start", help="Start extraction for a book")
    p_start.add_argument("--book", required=True, help="Path to book markdown file (e.g. Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md)")
    p_start.add_argument("--force", action="store_true", help="Force extraction even if book is marked complete in registry")
    
    p_assemble = subparsers.add_parser("assemble", help="Assemble translated chunks into book")
    p_assemble.add_argument("--book", required=True, help="Path to book markdown file")
    
    args = parser.parse_args()
    
    if args.command == "next":
        res = cmd_next(args)
    elif args.command == "start":
        res = cmd_start(args)
    elif args.command == "assemble":
        res = cmd_assemble(args)
    else:
        res = {"error": "Unknown command"}
        
    print(json.dumps(res, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
