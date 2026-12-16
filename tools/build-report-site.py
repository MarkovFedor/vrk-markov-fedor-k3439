"""Build a static reading page from the unchanged lab report."""
from pathlib import Path
import html
import hashlib
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / '.deps'))
import markdown

site_dir = ROOT / (sys.argv[1] if len(sys.argv) > 1 else 'docs')
source = (site_dir / 'report.md').read_text()
parser = markdown.Markdown(extensions=['tables', 'fenced_code', 'toc'], extension_configs={'toc': {'toc_depth': '2-3'}})
body = parser.convert(source)

def wrap_table(match):
    preceding = body[:match.start()]
    titles = re.findall(r'<h[23][^>]*>(.*?)</h[23]>', preceding, re.S)
    title = html.escape(re.sub('<[^>]+>', '', titles[-1]) if titles else 'Данные отчёта', quote=True)
    return f'<div class="table-shell"><div class="table-note" aria-hidden="true">Таблицу можно прокручивать по горизонтали</div><div class="table-scroll" tabindex="0" role="region" aria-label="{title}">{match.group(0)}</div></div>'

body = re.sub(r'<table>.*?</table>', wrap_table, body, flags=re.S)
template = (ROOT / 'tools/report-site-template.html').read_text()
for source_name, placeholder in [('styles.css', '{{STYLE_FILE}}'), ('app.js', '{{SCRIPT_FILE}}')]:
    asset = (site_dir / source_name).read_bytes()
    stem, suffix = source_name.rsplit('.', 1)
    filename = f'{stem}.{hashlib.sha256(asset).hexdigest()[:12]}.{suffix}'
    (site_dir / filename).write_bytes(asset)
    template = template.replace(placeholder, filename)
page = template.replace('<!-- CONTENT -->', body).replace('<!-- TOC -->', parser.toc)
(site_dir / 'index.html').write_text(page)
print(f'Built index.html: {len(source)} source characters; {len(re.findall(r"<table>", body))} tables')
