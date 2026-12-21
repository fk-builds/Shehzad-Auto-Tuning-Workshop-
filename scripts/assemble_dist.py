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
    if path.suffix.lower() == ".html":
        html = path.read_text(encoding="utf-8")
        theme_link = '<link rel="stylesheet" href="/site/monochrome-redesign.css">'
        if theme_link not in html:
            if "</head>" in html:
                html = html.replace("</head>", f"{theme_link}\n</head>", 1)
            else:
                html = f"{theme_link}\n{html}"
        target.write_text(html, encoding="utf-8")
    else:
        shutil.copy2(path, target)

for name in ("site", "imgs"):
    source = ROOT / name
    if source.exists(): shutil.copytree(source, DEST / name, dirs_exist_ok=True)
for name in ("logo2.png", "manifest.webmanifest", "service-worker.js", "robots.txt", "sitemap.xml"):
    source = ROOT / name
    if source.exists(): shutil.copy2(source, DEST / name)
print(f"Assembled static application: {DEST}")

# The redesigned React landing page is built separately so the established static
# workshop routes (including the existing pricing page) remain available alongside it.
SPA = ROOT / "spa-dist"
if (SPA / "landing.html").exists():
    source = SPA / "assets"
    if source.exists(): shutil.copytree(source, DEST / "assets", dirs_exist_ok=True)
    shutil.copy2(SPA / "landing.html", DEST / "index.html")
    print("Installed redesigned React landing page at /")
