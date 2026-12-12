#!/usr/bin/env python3
"""Turn a folder of your real photos into website-ready files.

    python3 tools/optimize_photos.py  path/to/my/photos

* Sorts the images by file name, fixes phone rotation, shrinks them to max 1400px,
  and saves them as assets/photos/photo-01.jpg, photo-02.jpg ... (up to 15).
* Prints a ready-to-paste `photos: [...]` block for js/config.js, with the right
  portrait / landscape / square shape for each picture. Just add your captions.

Needs Pillow:  pip install pillow
"""
import os
import sys
from PIL import Image, ImageOps

MAX = 1400
EXT = (".jpg", ".jpeg", ".png", ".webp", ".heic")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "photos")


def main():
    if len(sys.argv) < 2 or not os.path.isdir(sys.argv[1]):
        sys.exit(__doc__)
    files = sorted(f for f in os.listdir(sys.argv[1]) if f.lower().endswith(EXT))[:15]
    if not files:
        sys.exit("No images found in that folder.")
    os.makedirs(OUT, exist_ok=True)

    rows = []
    for n, name in enumerate(files, 1):
        img = ImageOps.exif_transpose(Image.open(os.path.join(sys.argv[1], name))).convert("RGB")
        img.thumbnail((MAX, MAX))
        w, h = img.size
        shape = "square" if abs(w - h) / max(w, h) < .12 else ("landscape" if w > h else "portrait")
        dest = f"photo-{n:02d}.jpg"
        img.save(os.path.join(OUT, dest), "JPEG", quality=82, optimize=True, progressive=True)
        rows.append(f'    {{ src: "assets/photos/{dest}", shape: "{shape}", caption: "Write a caption" }}')
        print(f"{name}  ->  {dest}  ({shape})")

    print("\nPaste this into js/config.js (replace the photos list):\n")
    print("  photos: [\n" + ",\n".join(rows) + "\n  ],")


if __name__ == "__main__":
    main()
