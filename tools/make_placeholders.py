#!/usr/bin/env python3
"""Creates soft placeholder photos (photo-01.jpg ... photo-12.jpg) so the gallery
looks complete before real photos are added. Safe to re-run: it never overwrites
a photo that already exists.

    python3 tools/make_placeholders.py
"""
import os
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "photos")
SIZES = {"portrait": (800, 1000), "landscape": (1000, 800), "square": (900, 900)}
SHAPES = ["portrait", "landscape", "square", "portrait", "portrait", "landscape",
          "square", "portrait", "landscape", "portrait", "square", "landscape"]
COLORS = [("#DCE5D8", "#C5D4C0"), ("#F1E4BD", "#E6D29A"), ("#EBD3CF", "#C88F8E"), ("#F5F1E8", "#DCCDB4")]


def font(size):
    for name in ("DejaVuSerif.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def heart(d, cx, cy, s, fill):
    d.ellipse((cx - s, cy - s, cx, cy), fill=fill)
    d.ellipse((cx, cy - s, cx + s, cy), fill=fill)
    d.polygon([(cx - s, cy - s * .25), (cx + s, cy - s * .25), (cx, cy + s * 1.25)], fill=fill)


os.makedirs(OUT, exist_ok=True)
for i, shape in enumerate(SHAPES, 1):
    path = os.path.join(OUT, f"photo-{i:02d}.jpg")
    if os.path.exists(path):
        continue
    w, h = SIZES[shape]
    top, bottom = COLORS[i % len(COLORS)]
    img = Image.new("RGB", (w, h), top)
    px = ImageDraw.Draw(img)
    for y in range(h):  # vertical gradient
        t = y / h
        c1, c2 = tuple(int(top[j:j + 2], 16) for j in (1, 3, 5)), tuple(int(bottom[j:j + 2], 16) for j in (1, 3, 5))
        px.line([(0, y), (w, y)], fill=tuple(int(c1[k] + (c2[k] - c1[k]) * t) for k in range(3)))
    heart(px, w // 2, h // 2 - 20, min(w, h) // 9, (255, 252, 247))
    f = font(34)
    label = f"photo-{i:02d}.jpg"
    tw = px.textlength(label, font=f)
    px.text(((w - tw) / 2, h // 2 + min(w, h) // 6), label, fill=(73, 59, 57), font=f)
    img.save(path, "JPEG", quality=80, optimize=True)
    print("created", os.path.normpath(path))
