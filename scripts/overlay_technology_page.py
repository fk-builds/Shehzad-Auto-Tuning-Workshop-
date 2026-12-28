"""Assemble the real Technology repository design and assets at /technology/."""
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "technology-section-source"
DIST = ROOT / "dist" / "technology"


def main() -> None:
    source_html = SOURCE / "index.html"
    images = SOURCE / "src" / "assets" / "images"
    public = SOURCE / "public"
    if not source_html.is_file() or not images.is_dir():
        raise SystemExit("Technology repository HTML or real image assets are missing")

    DIST.mkdir(parents=True, exist_ok=True)
    html = source_html.read_text(encoding="utf-8")
    for old, new in (
        ("/src/assets/images/", "/technology/src/assets/images/"),
        ("/site/", "/technology/site/"),
        ("/imgs/", "/technology/imgs/"),
        ("/logo-3d-nav.png", "/technology/logo-3d-nav.png"),
        ("/manifest.webmanifest", "/technology/manifest.webmanifest"),
        ("/gmp-config.js", "/technology/gmp-config.js"),
    ):
        html = html.replace(old, new)

    # The optional map configuration is not part of the upstream repo. Avoid a
    # pointless 404 while leaving the map's graceful no-key behavior intact.
    if not (public / "gmp-config.js").is_file():
        html = re.sub(r"\s*<script src=\"/technology/gmp-config\.js\"></script>", "", html)

    (DIST / "index.html").write_text(html, encoding="utf-8")
    shutil.copytree(images, DIST / "src" / "assets" / "images", dirs_exist_ok=True)

    for folder in ("site", "imgs"):
        source_folder = public / folder
        if source_folder.is_dir():
            shutil.copytree(source_folder, DIST / folder, dirs_exist_ok=True)

    for filename in ("logo-3d-nav.png", "manifest.webmanifest", "gmp-config.js"):
        source_file = public / filename
        if source_file.is_file():
            shutil.copy2(source_file, DIST / filename)

    # CSS background images use root-absolute paths in the source project.
    for stylesheet in (DIST / "site").rglob("*.css"):
        css = stylesheet.read_text(encoding="utf-8")
        css = css.replace("/imgs/", "/technology/imgs/")
        css = css.replace("/src/assets/images/", "/technology/src/assets/images/")
        stylesheet.write_text(css, encoding="utf-8")

    print(f"Technology repository design assembled at {DIST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
