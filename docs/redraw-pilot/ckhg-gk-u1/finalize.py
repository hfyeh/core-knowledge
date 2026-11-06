"""Compatibility entry point: render a source-read-only pilot preview into dist/."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[3]
subprocess.run([sys.executable, str(ROOT/'scripts/build_site.py'), '--preview-manifest',
                'docs/redraw-pilot/ckhg-gk-u1/manifest.json'], check=True)
