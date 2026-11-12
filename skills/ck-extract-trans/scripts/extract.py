#!/usr/bin/env python3
"""
Extract structured Markdown and images from a Core Knowledge PDF using pymupdf4llm.
Splits the extracted text into chapter-level chunks to prevent token limits and summarization.
"""
import argparse
import json
import os
import re
import sys
from pathlib import Path

def split_into_chapters(full_md):
    """
    Split extracted Markdown into logical chapter chunks.
    Recognizes patterns like:
      - # Chapter 1 / ## Chapter 1
      - # Energy Causes Change / ## Chapter 1: ...
      - Table of Contents
      - Glossary
    """
    lines = full_md.splitlines(keepends=True)
    chunks = []
    current_title = "front_matter"
    current_lines = []
    
    chapter_pattern = re.compile(
        r'^(?:#+\s*)?(?:Chapter|CHAPTER)\s*[*_]*(\d+|[IVXLCDM]+)',
        re.IGNORECASE
    )
    toc_pattern = re.compile(r'^(?:#+\s*)?(?:Table of Contents|TABLE OF CONTENTS)', re.IGNORECASE)
    glossary_pattern = re.compile(r'^(?:#+\s*)?(?:Glossary|GLOSSARY)', re.IGNORECASE)
    
    for line in lines:
        clean_l = line.strip()
        ch_match = chapter_pattern.search(clean_l)
        toc_match = toc_pattern.search(clean_l)
        glo_match = glossary_pattern.search(clean_l)
        
        if ch_match or toc_match or glo_match:
            if current_lines:
                chunk_text = "".join(current_lines).strip()
                if chunk_text:
                    chunks.append({
                        "name": current_title,
                        "text": chunk_text
                    })
                current_lines = []
            
            if toc_match:
                current_title = "table_of_contents"
            elif glo_match:
                current_title = "glossary"
            else:
                num = ch_match.group(1)
                current_title = f"chapter_{num}"
        
        current_lines.append(line)
        
    if current_lines:
        chunk_text = "".join(current_lines).strip()
        if chunk_text:
            chunks.append({
                "name": current_title,
                "text": chunk_text
            })
            
    # If no chapters were recognized, split by length (~1200 words per chunk)
    if len(chunks) <= 1:
        words = full_md.split()
        if len(words) > 1500:
            chunks = []
            chunk_size = 1200
            for i in range(0, len(words), chunk_size):
                part_words = words[i:i + chunk_size]
                chunks.append({
                    "name": f"part_{i // chunk_size + 1}",
                    "text": " ".join(part_words)
                })
                
    return chunks

def extract_pdf(pdf_path, work_dir, image_dest_rel=None):
    try:
        import pymupdf4llm
        import fitz
    except ImportError:
        print(json.dumps({"error": "pymupdf4llm not installed. Run with 'uv run --with pymupdf4llm'"}))
        sys.exit(1)
        
    pdf_path = Path(pdf_path).resolve()
    work_dir = Path(work_dir).resolve()
    work_dir.mkdir(parents=True, exist_ok=True)
    
    img_dir = work_dir / "images"
    img_dir.mkdir(parents=True, exist_ok=True)
    
    doc = fitz.open(pdf_path)
    total_pages = len(doc)
    
    full_md = pymupdf4llm.to_markdown(
        doc,
        write_images=True,
        image_path=str(img_dir),
        image_format="png"
    )
    doc.close()
    
    # Save full raw markdown
    (work_dir / "extracted_full.md").write_text(full_md, encoding="utf-8")
    
    # Split into chapter chunks
    chunks = split_into_chapters(full_md)
    chunk_dir = work_dir / "chunks"
    chunk_dir.mkdir(parents=True, exist_ok=True)
    
    chunk_records = []
    for idx, c in enumerate(chunks):
        chunk_filename = f"{idx:02d}_{c['name']}.source.md"
        chunk_path = chunk_dir / chunk_filename
        
        # If relative image path specified, adjust markdown image links
        text = c["text"]
        if image_dest_rel:
            text = text.replace(str(img_dir) + "/", image_dest_rel.rstrip("/") + "/")
            text = text.replace(str(img_dir), image_dest_rel)
            
        chunk_path.write_text(text, encoding="utf-8")
        chunk_records.append({
            "index": idx,
            "name": c["name"],
            "source_filename": chunk_filename,
            "target_filename": f"{idx:02d}_{c['name']}.zh.md",
            "en_words": len(text.split()),
            "status": "pending_translation"
        })
        
    images = [f.name for f in img_dir.glob("*.png")]
    
    manifest = {
        "pdf_path": str(pdf_path),
        "total_pages": total_pages,
        "total_en_words": len(full_md.split()),
        "chunks": chunk_records,
        "images_count": len(images),
        "images": sorted(images)
    }
    
    (work_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    
    return manifest

def main():
    parser = argparse.ArgumentParser(description="Extract structured Markdown and assets from a Core Knowledge PDF.")
    parser.add_argument("--pdf", required=True, help="Path to input PDF file")
    parser.add_argument("--work-dir", required=True, help="Working directory for extracted chunks")
    parser.add_argument("--image-dest", default=None, help="Relative image path to write in Markdown")
    args = parser.parse_args()
    
    manifest = extract_pdf(args.pdf, args.work_dir, args.image_dest)
    print(json.dumps({
        "status": "ok",
        "pdf": args.pdf,
        "pages": manifest["total_pages"],
        "words": manifest["total_en_words"],
        "chunks": len(manifest["chunks"]),
        "images": manifest["images_count"]
    }, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
