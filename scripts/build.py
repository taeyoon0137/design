"""Resolve the flat CSS entry and verify the portable bundle (Python 3.9+)."""
import hashlib
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
styles = root / "src/style"
parts = []
for line in (styles / "index.css").read_text().splitlines():
    match = re.fullmatch(r'@import "\./([a-z-]+\.css)";', line)
    if not match or match[1] == "index.css" or match[1] in parts:
        raise SystemExit(f"Expected one unique local CSS import per line: {line}")
    parts.append(match[1])
if not parts:
    raise SystemExit("No styles to bundle")
css = "\n".join((styles / name).read_text() for name in parts)
if re.search(r'@import|url\s*\(', css, re.I):
    raise SystemExit("The release must be standalone")
used = set(re.findall(r'var\((--mono-[\w-]+)', css + (root / "preview/preview.css").read_text()))
defined = set(re.findall(r'(--mono-[\w-]+):', css))
if used - defined:
    raise SystemExit(f"Undefined tokens: {sorted(used - defined)}")
out = root / "dist/monochrome.css"
out.parent.mkdir(exist_ok=True)
notice = (root / "LICENSE").read_text().strip()
data = f"/*!\n{notice}\n*/\n{css}".encode("utf-8")
out.write_bytes(data)
digest = hashlib.sha256(data).hexdigest()
out.with_suffix(".css.sha256").write_text(f"{digest}  {out.name}\n")
print(f"{out.name}  {digest}")
