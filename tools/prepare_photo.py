"""
prepare_photo.py: make a web-ready copy of a photo for the website.

WHAT IT DOES (for each photo you give it)
  1. Turns the picture the right way up (phones and cameras often store
     "rotate me" as a note instead of rotating the pixels).
  2. Converts the colours to sRGB, the colour space every browser expects,
     so colours look the same as on your screen.
  3. Shrinks it so the longest side is 1600 px (enough for sharp photos on
     large and high-resolution screens, but about 10-30x smaller in file size).
  4. Saves it as a JPEG with NO metadata: no GPS location, no camera
     model, no date, no owner name. Only the pixels are kept.
  5. Checks the result really has no metadata and prints the new size.

The original is never changed. Run it from the website folder:

    python3 tools/prepare_photo.py  SOURCE  NEW-NAME  [SOURCE NEW-NAME ...]

Example:
    python3 tools/prepare_photo.py \
        _private/photos/teaching/izmir_workshop_2026/DSCF2630.jpg \
        izmir-2026-teaching-smile

-> creates assets/images/photos/izmir-2026-teaching-smile.jpg

Options:
    --size 1200   use a different longest side (default 1600)

Needs Pillow (the Python imaging library): python3 -m pip install Pillow
"""

import io
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

OUT_DIR = Path("assets/images/photos")  # public folder the website uses
QUALITY = 80  # JPEG quality: 80 looks identical to the eye, much smaller


def to_srgb(im):
    """Convert colours to sRGB if the photo carries another colour profile
    (e.g. Adobe RGB from a camera). Without this, colours can look dull."""
    icc = im.info.get("icc_profile")
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            dst = ImageCms.createProfile("sRGB")
            im = ImageCms.profileToProfile(im, src, dst, outputMode="RGB")
        except Exception:
            pass  # unreadable profile: fall back to a plain conversion below
    return im.convert("RGB")


def prepare(source, name, size):
    src = Path(source)
    out = OUT_DIR / (Path(name).stem + ".jpg")
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)  # step 1: upright
        im = to_srgb(im)  # step 2: sRGB colours
        im.thumbnail((size, size), Image.LANCZOS)  # step 3: shrink, keep shape
        # Step 4: a brand-new image holding only the pixels, so nothing from
        # the original file (EXIF, GPS, XMP, comments) can travel along.
        clean = Image.new("RGB", im.size)
        clean.paste(im)
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        clean.save(out, "JPEG", quality=QUALITY, optimize=True, progressive=True)

    # Step 5: check. getexif() is empty when there is no metadata at all.
    with Image.open(out) as check:
        assert not check.getexif(), f"metadata left in {out}"
        assert "xmp" not in check.info and "icc_profile" not in check.info
        w, h = check.size
    before = src.stat().st_size / 1e6
    after = out.stat().st_size / 1e3
    print(f"{out}  {w}x{h}  {after:.0f} KB  (was {before:.1f} MB)  no metadata")


if __name__ == "__main__":
    args = sys.argv[1:]
    size = 1600
    if "--size" in args:  # optional "--size 1200"
        i = args.index("--size")
        size = int(args[i + 1])
        del args[i : i + 2]
    if not args or len(args) % 2:
        sys.exit(__doc__)
    for source, name in zip(args[::2], args[1::2]):  # pairs: SOURCE NAME
        prepare(source, name, size)
