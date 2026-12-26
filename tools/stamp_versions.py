# Adds ?v=<content hash> to the site's own JS/CSS includes so browsers fetch fresh copies after every change.
# Run from the repo root after editing writing.js, talks.js, links.js or fonts.css:  python3 tools/stamp_versions.py
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
assets = ['writing.js', 'talks.js', 'links.js', 'fonts.css']
ver = {a: hashlib.sha1((root / a).read_bytes()).hexdigest()[:8] for a in assets}
for page in root.rglob('*.html'):
    if 'tools' in page.parts: continue
    s = page.read_text(encoding='utf-8')
    t = re.sub(r'((?:src|href)="(?:\.\./|/)?)(' + '|'.join(map(re.escape, assets)) + r')(?:\?v=[0-9a-f]+)?"',
               lambda m: f'{m.group(1)}{m.group(2)}?v={ver[m.group(2)]}"', s)
    if t != s: page.write_text(t, encoding='utf-8'); print('stamped', page.relative_to(root))
