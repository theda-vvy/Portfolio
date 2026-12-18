"""Prepare the supplied Umoja exports for the case study.

Usage: python3 scripts/import-umoja-images.py "<folder with the Umoja exports>"
The originals live on the owner's Mac in Desktop/Desktop/U/Umoja.

Writes public/projects/umoja/<name>.webp (2000 px on the long side), <name>-s.webp
(960 px) and lib/umoja-sizes.ts. The 3D shapes keep their transparency.
Guide-page exports (the 83–89 sheets) carry the manual's running header, caption and
page number; those strips are cropped off, or patched where the design runs edge to edge.
"""
from pathlib import Path
import sys
from PIL import Image, ImageFilter, ImageOps

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(sys.argv[1])
OUT = ROOT / 'public/projects/umoja'
OUT.mkdir(parents=True, exist_ok=True)

# name: (source file, kind). kind: 'photo' | 'sheet' (crop the guide's header and footer) | 'cut' (transparent).
FILES = {
    'campaign-hands': ('83 — Applications — Photographic masks in campaigns.png', 'patch'),
    'poster-wall': ('84 — Applications — Photographic campaigns.png', 'sheet'),
    'poster-series': ('85 — Applications — Poster series in context.png', 'sheet'),
    'billboard-promise': ('86 — Applications — Billboard brand promise.png', 'sheet'),
    'billboard-statement': ('88 — Applications — Billboard service statement mockup.png', 'sheet'),
    'billboard-material': ('89 — Applications — Material-led environmental display.png', 'sheet'),
    'tote': ('Bag_Chair_Mockup_ 3 1.png', 'photo'),
    'tee': ('skateboarder t-shirt mockup 1.png', 'photo'),
    'cap': ('ChatGPT Image 27 Sept 2026, 07_29_23 1.png', 'photo'),
    'pin': ('ChatGPT Image 27 Sept 2026, 07_29_23 2.png', 'photo'),
    'id-lanyard': ('ID Card Mockup MInimal 1.png', 'photo'),
    'id-clay': ('staff-id.png', 'photo'),
    'id-sage': ('staff-id-1.png', 'photo'),
    'prospectus-sage': ('prospectus-cover-1.png', 'photo'),
    'prospectus-clay': ('prospectus-cover.png', 'photo'),
    'slide-title': ('slide-title.png', 'photo'),
    'slide-section': ('slide-section.png', 'photo'),
    'slide-content': ('slide-content.png', 'photo'),
    'slide-data': ('slide-data.png', 'photo'),
    'post-question': ('Frame 10.png', 'photo'),
    'post-standard-ring': ('Frame 15.png', 'photo'),
    'post-towels': ('Frame 16.png', 'photo'),
    'post-standard-glass': ('Frame 17.png', 'photo'),
    'post-delivery-sage': ('Frame 18.png', 'photo'),
    'post-knowledge': ('Frame 19.png', 'photo'),
    'post-hands': ('Frame 20.png', 'photo'),
    'post-delivery-oil': ('Frame 21.png', 'photo'),
    'post-candle': ('Frame 22.png', 'photo'),
    'post-programme': ('social-announcement.png', 'photo'),
    'post-standard-ceramic': ('social-quote.png', 'photo'),
    'pattern': ('Frame 7.png', 'photo'),
    'badge-still': ('Layer_1.png', 'cut'),
    'badge-be-still': ('Layer_1-1.png', 'cut'),
    'badge-mark': ('Layer_1-2.png', 'cut'),
    # The 3D language: each of the five core shapes in ceramic, textile and glass.
    '3d/hold-ceramic': ('ChatGPT Image 27 Sept 2026, 01_58_56.png', 'cut'),
    '3d/hold-textile': ('ChatGPT Image 27 Sept 2026, 01_58_46.png', 'cut'),
    '3d/hold-glass': ('ChatGPT Image 27 Sept 2026, 01_59_07.png', 'cut'),
    '3d/connect-ceramic': ('ChatGPT Image 27 Sept 2026, 02_20_53.png', 'cut'),
    '3d/connect-textile': ('ChatGPT Image 27 Sept 2026, 02_20_59.png', 'cut'),
    '3d/connect-glass': ('ChatGPT Image 27 Sept 2026, 02_21_03.png', 'cut'),
    '3d/gather-ceramic': ('ChatGPT Image 27 Sept 2026, 02_42_51.png', 'cut'),
    '3d/gather-textile': ('ChatGPT Image 27 Sept 2026, 02_42_44.png', 'cut'),
    '3d/gather-glass': ('ChatGPT Image 27 Sept 2026, 02_42_56.png', 'cut'),
    '3d/guide-ceramic': ('ChatGPT Image 27 Sept 2026, 04_26_09.png', 'cut'),
    '3d/guide-textile': ('ChatGPT Image 27 Sept 2026, 04_25_59.png', 'cut'),
    '3d/guide-glass': ('ChatGPT Image 27 Sept 2026, 04_26_05.png', 'cut'),
    '3d/shelter-ceramic': ('ChatGPT Image 27 Sept 2026, 05_09_42.png', 'cut'),
    '3d/shelter-textile': ('ChatGPT Image 27 Sept 2026, 05_09_48.png', 'cut'),
    '3d/shelter-glass': ('ChatGPT Image 27 Sept 2026, 05_09_56.png', 'cut'),
    'ring-sage': ('ChatGPT Image 26 Sept 2026, 23_27_54.png', 'photo'),
    'ring-plum': ('ChatGPT Image 26 Sept 2026, 23_35_25.png', 'photo'),
}

COVER = 'post-standard-glass'


def patch(im: Image.Image, box: tuple[int, int, int, int], source_dy: int) -> None:
    """Cover a small strip of page furniture with soft, blurred image from just beside it."""
    x0, y0, x1, y1 = box
    donor = im.crop((x0, y0 + source_dy, x1, y1 + source_dy)).filter(ImageFilter.GaussianBlur(18))
    mask = Image.new('L', donor.size, 0)
    inner = Image.new('L', (donor.width - 60, donor.height - 60), 255)
    mask.paste(inner, (30, 30))
    im.paste(donor, (x0, y0), mask.filter(ImageFilter.GaussianBlur(14)))


sizes = {}
for name, (file, kind) in FILES.items():
    im = ImageOps.exif_transpose(Image.open(SOURCE / file))
    if kind == 'cut':
        im = im.convert('RGBA')
        # Trim to the object, ignoring the faint haze some renders leave in the corners.
        im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())
    else:
        im = im.convert('RGB')
    if kind == 'sheet':
        # 6400 × 4000 guide pages: running header in the top 260 px, caption and folio below 3780.
        im = im.crop((0, 260, im.width, 3780))
    if kind == 'patch':
        # The design fills the page, so only the header word and the folio are painted out.
        patch(im, (5680, 120, 6220, 290), 240)
        patch(im, (5960, 3770, 6240, 3940), -260)
    large = im.copy()
    large.thumbnail((2000 if kind != 'cut' else 1100, 2000 if kind != 'cut' else 1100), Image.Resampling.LANCZOS)
    small = im.copy()
    small.thumbnail((960 if kind != 'cut' else 560, 1400), Image.Resampling.LANCZOS)
    target = OUT / f'{name}.webp'
    target.parent.mkdir(parents=True, exist_ok=True)
    large.save(target, quality=84, method=5)
    small.save(OUT / f'{name}-s.webp', quality=80, method=5)
    if name == COVER:
        # The work board asks for <cover>-960.webp.
        small.save(OUT / f'{name}-960.webp', quality=80, method=5)
    sizes[name] = (large.width, large.height, small.width)
    print(name, large.size, kind)

lines = [f"  '{name}': [{w}, {h}, {s}]," for name, (w, h, s) in sizes.items()]
(ROOT / 'lib/umoja-sizes.ts').write_text(
    '/** Generated by scripts/import-umoja-images.py: width, height and the small variant width. */\n'
    'export const umojaSizes: Record<string, [number, number, number]> = {\n' + '\n'.join(lines) + '\n};\n'
)
