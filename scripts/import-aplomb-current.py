"""Convert the APLOMB renders of the current aircraft to WebP and list their sizes.

Usage: python3 scripts/import-aplomb-current.py RENDER_DIR PACK_DIR
RENDER_DIR holds the studio renders; PACK_DIR is the designer's Aplomb folder.
"""
import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/projects/aplomb/current"
SIZES = ROOT / "lib/aplomb-sizes.ts"

STUDIO = ["family", "h30", "h150", "h400", "h30clay", "h150clay", "h400clay", "low30", "low150", "low400", "svc30", "v30", "v150", "v400"]
PACK = {
    "close30": "photo/tr2/famfinal2/F30_frost_close.png",
    "close150": "photo/tr2/famfinal2/F150_frost_close.png",
    "dream30": "case_study/assets/06_expressions/studio_material/APLOMB30_DR_dream_translucent.png",
    "dream150": "case_study/assets/06_expressions/studio_material/APLOMB150_DR_dream_translucent.png",
}


def save(source: Path, name: str, width: int, small: int) -> tuple[int, int, int]:
    image = Image.open(source).convert("RGB")
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
    target = OUT / f"{name}.webp"
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target, quality=82, method=6)
    if small:
        image.resize((small, round(image.height * small / image.width)), Image.Resampling.LANCZOS).save(OUT / f"{name}-s.webp", quality=80, method=6)
    return image.width, image.height, small


def main() -> None:
    renders, pack = Path(sys.argv[1]), Path(sys.argv[2])
    sizes: dict[str, tuple[int, int, int]] = {}
    for name in STUDIO:
        sizes[name] = save(renders / f"{name}.png", name, 2400 if name == "family" else 1800, 1200 if name == "family" else 960 if not name.startswith("low") else 720)
    # The project cover asks for a "-960" variant that fits 960 x 1100.
    cover = Image.open(renders / "low150.png").convert("RGB")
    cover.thumbnail((960, 1100), Image.Resampling.LANCZOS)
    cover.save(OUT / "low150-960.webp", quality=82, method=6)
    for name, path in PACK.items():
        sizes[name] = save(pack / path, name, 1600, 960)
    for index in range(36):
        name = f"grip/grip{index:02d}"
        sizes[name] = save(renders / f"grip{index:02d}.png", name, 840, 0)
    lines = [line for line in SIZES.read_text().splitlines() if "'current/" not in line]
    end = max(i for i, line in enumerate(lines) if re.match(r"\s+'", line)) + 1
    lines[end:end] = [f"  'current/{name}': [{w}, {h}, {s}]," for name, (w, h, s) in sorted(sizes.items())]
    SIZES.write_text("\n".join(lines) + "\n")


if __name__ == "__main__":
    main()
