"""Build the self-contained Pages entry and portable HTML using only Python's stdlib."""
from pathlib import Path
import re
root = Path(__file__).resolve().parent
html = (root / 'index.html').read_text()
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + (root/'style.css').read_text() + '</style>')
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>\n'+(root/m[1]).read_text()+'\n</script>', html)
(root/'docs'/'index.html').write_text(html)
(root/'GreenLoop-offline.html').write_text(html)
