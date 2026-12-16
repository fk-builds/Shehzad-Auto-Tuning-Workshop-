"""Assemble the static workshop app for Vercel from generated site files."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "dist"
shutil.rmtree(DEST, ignore_errors=True)
DEST.mkdir(parents=True, exist_ok=True)

for path in ROOT.rglob("*.html"):
    relative = path.relative_to(ROOT)
    if any(part in {".git", "node_modules", "dist", "veyra-interactive-car", "__pycache__"} for part in relative.parts):
        continue
    target = DEST / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, target)

for name in ("site", "imgs"):
    source = ROOT / name
    if source.exists(): shutil.copytree(source, DEST / name, dirs_exist_ok=True)
for name in ("logo2.png", "manifest.webmanifest", "offline.html", "service-worker.js", "robots.txt", "sitemap.xml"):
    source = ROOT / name
    if source.exists(): shutil.copy2(source, DEST / name)
print(f"Assembled static application: {DEST}")
