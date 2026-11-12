#!/usr/bin/env python3
import json
import os
import sys
import unittest
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parents[1]
SCRIPTS_DIR = SKILL_DIR / "scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

from extract import split_into_chapters
from validate import validate_translation
from workflow import find_pdf_for_md, get_book_slug

class TestCkExtractTrans(unittest.TestCase):
    def test_find_pdf_for_md(self):
        pdf = find_pdf_for_md("Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md")
        self.assertIsNotNone(pdf)
        self.assertTrue(pdf.name.endswith(".pdf"))
        self.assertIn("Energy", pdf.name)

        pdf_hg = find_pdf_for_md("History & Geography/Kindergarten/CKHG_GK_U1_Let's_Explore_Our_World_SR.md")
        self.assertIsNotNone(pdf_hg)
        self.assertTrue(pdf_hg.name.endswith(".pdf"))

    def test_split_into_chapters(self):
        sample_md = """
# Front matter
Some introduction

# Chapter 1: Energy Causes Change
Content of chapter 1.

## Chapter 2: Moving Objects
Content of chapter 2.

### Glossary
Energy: ability to cause change.
"""
        chunks = split_into_chapters(sample_md)
        self.assertGreaterEqual(len(chunks), 3)
        names = [c["name"] for c in chunks]
        self.assertIn("chapter_1", names)
        self.assertIn("chapter_2", names)

    def test_get_book_slug(self):
        slug = get_book_slug("Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md")
        self.assertTrue(slug.startswith("cksci-g4u1-energy"))
        self.assertIn("-", slug)

    def test_validate_translation_detects_summary(self):
        # Test on currently summarized G4U1 file
        pdf = find_pdf_for_md("Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md")
        md = SKILL_DIR.parents[1] / "Science/Grade 4/CKSci_G4U1_Energy-Transfer-and-Transformation_SR.md"
        result = validate_translation(pdf, md)
        self.assertEqual(result["status"], "FAIL")
        self.assertNotEqual(result["verdict"], "PASS_COMPLETE")

    def test_sync_index_completion(self):
        from workflow import sync_index_completion
        import tempfile
        with tempfile.TemporaryDirectory() as tmp:
            tmp_root = Path(tmp)
            book_path = "Science/Grade 4/Book_SR.md"
            idx_path = tmp_root / "Science/Grade 4/INDEX.md"
            idx_path.parent.mkdir(parents=True, exist_ok=True)
            (tmp_root / book_path).touch()
            idx_path.write_text("| [學生讀本（未完成）](Book_SR.md) | [教師指南](Book_TG.md) |")
            sync_index_completion(book_path, root=tmp_root)
            self.assertIn("[學生讀本](Book_SR.md)", idx_path.read_text())
            self.assertNotIn("（未完成）", idx_path.read_text())

if __name__ == "__main__":
    unittest.main()
