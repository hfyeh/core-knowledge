import json
import sys
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import admin_server  # noqa: E402


class AdminServerLabTests(unittest.TestCase):
    def test_render_rewrites_ck_lab_src_and_poster_and_serves_lab_assets(self):
        with tempfile.TemporaryDirectory() as tmp:
            repo = Path(tmp)
            book = 'Science/Grade 4/Unit1.md'
            (repo / 'Science/Grade 4/labs').mkdir(parents=True)
            (repo / 'Science/Grade 4/labs/demo.js').write_text('export function mount() { return {}; }\n', encoding='utf-8')
            (repo / 'Science/Grade 4/labs/demo.webp').write_bytes(b'RIFFdemo')
            (repo / 'docs').mkdir()
            (repo / 'docs/books.json').write_text(json.dumps({'books': {book: {'state': 'review'}}}), encoding='utf-8')

            rendered = admin_server.render(
                repo,
                book,
                '<ck-lab src="labs/demo.js" poster="labs/demo.webp" deps="matter" title="Demo"></ck-lab>',
            )
            self.assertIn('src="/file/Science/Grade%204/labs/demo.js"', rendered)
            self.assertIn('poster="/file/Science/Grade%204/labs/demo.webp"', rendered)

            class TestHandler(admin_server.Handler):
                root = repo

            server = admin_server.ThreadingHTTPServer(('127.0.0.1', 0), TestHandler)
            port = server.server_address[1]
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                for path, expected_ct in (
                    ('/lab-core.js', 'text/javascript'),
                    ('/lab-core.css', 'text/css'),
                    ('/vendor/matter.min.js', 'text/javascript'),
                    ('/file/Science/Grade%204/labs/demo.js', 'text/javascript'),
                ):
                    with urlopen(f'http://127.0.0.1:{port}{path}') as resp:
                        self.assertEqual(resp.status, 200)
                        self.assertIn(expected_ct, resp.headers.get('Content-Type', ''))
                        self.assertTrue(len(resp.read()) > 0)
            finally:
                server.shutdown()
                server.server_close()


if __name__ == '__main__':
    unittest.main()
