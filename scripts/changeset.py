"""Preview changesets, prepare a release, or print the published notes."""
import argparse
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
version = root / "VERSION"
log = root / "CHANGELOG.md"
current = version.read_text().strip()
if not re.fullmatch(r"(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}", current):
    raise SystemExit("Invalid VERSION")
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("mode", nargs="?", choices=["preview", "release", "notes"], default="preview")
mode = parser.parse_args().mode
heading, sep, history = log.read_text().partition("\n## ")
if not sep or not history.startswith(f"v{current}\n"):
    raise SystemExit("VERSION must match the first changelog heading")
entries = sorted(p for p in (root / ".changeset").glob("*.md") if p.name != "README.md")
if mode == "notes":
    if entries:
        raise SystemExit("Prepare pending changes before publishing")
    print(history.partition("\n")[2].split("\n## ")[0].strip())
    raise SystemExit
if not entries:
    print("No pending changesets")
    raise SystemExit(1 if mode == "release" else 0)
levels = ["major", "minor", "patch"]
index = 2
notes = []
for path in entries:
    match = re.fullmatch(r"---\nbump: (major|minor|patch)\n---\n([^\n]+)", path.read_text().strip())
    if not match or not match[2].strip():
        raise SystemExit(f"Invalid changeset: {path.name}")
    index = min(index, levels.index(match[1]))
    notes.append("- " + match[2].strip())
numbers = list(map(int, current.split(".")))
numbers[index] += 1
numbers[index + 1:] = [0] * (2 - index)
target = ".".join(map(str, numbers))
section = f"## v{target}\n\n" + "\n".join(notes)
print(section)
if mode == "release":
    log.write_text(f"{heading}\n{section}\n\n## {history}")
    version.write_text(target + "\n")
    for path in entries:
        path.unlink()
