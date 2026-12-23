from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "technology-section-source"
DIST = ROOT / "dist" / "technology"


def main() -> None:
    source_html = SOURCE / "index.html"
    output_html = DIST / "index.html"
    if not source_html.is_file():
        raise SystemExit(f"Technology section source missing: {source_html}")

    DIST.mkdir(parents=True, exist_ok=True)
    html = source_html.read_text(encoding="utf-8")
    html = html.replace("/src/assets/images/", "/technology/assets/images/")
    output_html.write_text(html, encoding="utf-8")

    source_images = SOURCE / "src" / "assets" / "images"
    output_images = DIST / "assets" / "images"
    if not source_images.is_dir():
        raise SystemExit(f"Technology section image assets missing: {source_images}")
    shutil.copytree(source_images, output_images, dirs_exist_ok=True)
    print(f"Technology page assembled at {output_html.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
