#!/usr/bin/env python3
"""
Validation script for Core Knowledge translations.
Computes Chinese-to-English ratio, checks numerical/historical dates preservation,
verifies image tags, and flags summaries or truncated text.
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

def count_words_in_pdf(pdf_path):
    try:
        out = subprocess.check_output(["pdftotext", str(pdf_path), "-"], text=True, stderr=subprocess.DEVNULL)
        return len(out.split()), out
    except Exception:
        return 0, ""

def validate_translation(pdf_path, md_path, source_md=None):
    pdf_path = Path(pdf_path).resolve()
    md_path = Path(md_path).resolve()
    
    if not pdf_path.exists():
        return {"error": f"PDF not found: {pdf_path}"}
    if not md_path.exists():
        return {"error": f"Markdown not found: {md_path}"}
        
    en_words, raw_en_text = count_words_in_pdf(pdf_path)
    if source_md and Path(source_md).exists():
        # Compare against the cleaned, boilerplate-trimmed source (no copyright/credits)
        raw_en_text = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', Path(source_md).read_text(encoding="utf-8"))
        en_words = len(raw_en_text.split())
    md_text = md_path.read_text(encoding="utf-8")
    
    md_lines = len(md_text.splitlines())
    zh_chars = len(re.findall(r'[\u4e00-\u9fff]', md_text))
    
    ratio = round(zh_chars / en_words, 2) if en_words > 0 else 0.0
    
    # 1. Ratio check
    if ratio >= 1.05:
        ratio_verdict = "PASS_COMPLETE"
    elif ratio >= 0.85:
        ratio_verdict = "WARN_SLIGHTLY_CONDENSED"
    else:
        ratio_verdict = "FAIL_SUMMARY_OR_TRUNCATED"
        
    # 2. Number preservation check
    # Extract salient numbers (years, measurements >= 2 digits)
    salient_numbers = set(re.findall(r'\b(?:1[5-9]\d{2}|20\d{2}|\d{2,5})\b', raw_en_text))
    found_numbers = set()
    missing_numbers = set()
    for num in salient_numbers:
        if num in md_text:
            found_numbers.add(num)
        else:
            missing_numbers.add(num)
            
    num_preservation_rate = (
        round(len(found_numbers) / len(salient_numbers), 2)
        if salient_numbers else 1.0
    )
    
    # 3. Image tags check
    image_tags = re.findall(r'!\[([^\]]*)\]\(([^)]+)\)', md_text)
    images_verified = 0
    images_missing_on_disk = []
    
    md_dir = md_path.parent
    for alt, link in image_tags:
        # Ignore external http/https
        if link.startswith("http://") or link.startswith("https://"):
            images_verified += 1
            continue
        # Check local file
        target = (md_dir / link).resolve()
        if target.exists():
            images_verified += 1
        else:
            images_missing_on_disk.append(link)
            
    # 4. Pedagogical section check
    has_big_question = ("核心問題" in md_text or "Big Question" in md_text)
    has_vocabulary = ("詞彙小字典" in md_text or "Vocabulary" in md_text)
    
    # 5. Noise / boilerplate check (must match CKHG_GK_U1 cleanliness)
    noise = []
    if re.search(r'<!--|<br\s*/?>|picture text', md_text, re.I):
        noise.append("html_or_ocr_markers")
    if re.search(r'創用\s*CC|Creative Commons|版權|本教科書所有權|Core Knowledge', md_text):
        noise.append("copyright_or_license_or_core_knowledge")
    if re.search(r'\.ck-trans/', md_text):
        noise.append("workdir_image_links")
    # short isolated garbage lines (<=3 chars, non-heading, non-list, non-image)
    junk = [l for l in md_text.splitlines()
            if l.strip() and len(l.strip()) <= 3 and not re.match(r'^(#|-|\d+\.|---|\*|!|\|)', l.strip())
            and not re.search(r'[\u4e00-\u9fff]', l)]
    if junk:
        noise.append(f"junk_lines:{junk[:5]}")

    passed = (ratio_verdict == "PASS_COMPLETE" and num_preservation_rate >= 0.85 and not noise)
    
    return {
        "status": "PASS" if passed else "FAIL",
        "verdict": ratio_verdict,
        "noise": noise,
        "metrics": {
            "en_words": en_words,
            "zh_chars": zh_chars,
            "ratio": ratio,
            "md_lines": md_lines,
            "salient_numbers_total": len(salient_numbers),
            "salient_numbers_found": len(found_numbers),
            "salient_numbers_rate": num_preservation_rate,
            "image_tags_count": len(image_tags),
            "images_verified_on_disk": images_verified,
            "images_missing_on_disk": images_missing_on_disk[:5],
            "has_big_question": has_big_question,
            "has_vocabulary": has_vocabulary
        }
    }

def main():
    parser = argparse.ArgumentParser(description="Validate translation completeness against original PDF.")
    parser.add_argument("--pdf", required=True, help="Path to original raw PDF")
    parser.add_argument("--md", required=True, help="Path to translated Markdown")
    parser.add_argument("--source-md", default=None, help="Cleaned extracted source markdown")
    args = parser.parse_args()
    
    result = validate_translation(args.pdf, args.md, args.source_md)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if result.get("status") != "PASS":
        sys.exit(1)

if __name__ == "__main__":
    main()
