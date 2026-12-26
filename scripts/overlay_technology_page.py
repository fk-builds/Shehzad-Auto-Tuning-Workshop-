"""Overlay the built Technology React app at /technology/ in the workshop site."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "technology-section-source" / "dist"
DIST = ROOT / "dist" / "technology"


def main() -> None:
    if not (SOURCE / "index.html").is_file():
        raise SystemExit(f"Built Technology app missing: {SOURCE / 'index.html'}")

    DIST.mkdir(parents=True, exist_ok=True)
    shutil.copytree(SOURCE, DIST, dirs_exist_ok=True)
    print(f"Technology app assembled at {DIST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
