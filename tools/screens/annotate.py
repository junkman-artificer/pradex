"""Crop, annotate, and convert quest screenshots for Pradex galleries.

Usage: python annotate.py marks.json <Pradex_Quest_Log folder> docs/assets/screens
Each entry in marks.json names a source screenshot, the output file, and its marks.
Mark coordinates are in pixels of the screenshot scaled to 1423 wide.
"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont

REF_W = 1423                 # screenshots are scaled to this width; mark coordinates use it too
CROP = (0, 70, 1148, 1828)   # drop the status bar, side margin, and bottom menu
WIDTH, S = 720, 2            # output width; S = supersampling for smooth lines
GOLD, SHADE, TAG = (255, 200, 60, 255), (0, 0, 0, 170), (16, 18, 24, 235)
ALT = (110, 200, 255, 255)  # second route in the same picture
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def render(src, marks):
    im = Image.open(src).convert("RGB")
    if im.width != REF_W:  # some screenshots are saved smaller; bring them to the same scale first
        im = im.resize((REF_W, round(im.height * REF_W / im.width)), Image.LANCZOS)
    im = im.crop(CROP)
    k = WIDTH / im.width
    H = round(im.height * k)
    base = im.resize((WIDTH * S, H * S), Image.LANCZOS).convert("RGBA")
    ov = Image.new("RGBA", base.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    f = ImageFont.truetype(FONT, 22 * S)
    P = lambda x, y: ((x - CROP[0]) * k * S, (y - CROP[1]) * k * S)
    import math
    for m in marks:  # dashed walking routes go under the rings and tags
        if m["shape"] != "path":
            continue
        pts = [P(*q) for q in m["points"]]
        dash, gap, on, left = 22 * S, 14 * S, True, 22 * S
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            seg = math.hypot(x1 - x0, y1 - y0); pos = 0
            while pos < seg:
                step = min(left, seg - pos)
                if on:
                    ax, ay = x0 + (x1 - x0) * pos / seg, y0 + (y1 - y0) * pos / seg
                    bx, by = x0 + (x1 - x0) * (pos + step) / seg, y0 + (y1 - y0) * (pos + step) / seg
                    d.line((ax, ay, bx, by), fill=SHADE, width=11 * S)
                    d.line((ax, ay, bx, by), fill=ALT if m.get("color") == "alt" else GOLD, width=5 * S)
                pos += step; left -= step
                if left <= 0:
                    on = not on; left = dash if on else gap
    for m in marks:
        if m["shape"] == "path":
            continue
        if m["shape"] == "ring":
            x, y = P(*m["at"]); r = m["r"] * S
            box = (x - r, y - r, x + r, y + r)
            d.ellipse(box, outline=SHADE, width=9 * S); d.ellipse(box, outline=GOLD, width=4 * S)
            edge = lambda dirn: (x, y + r * dirn)
        else:  # box
            (x0, y0), (x1, y1) = P(*m["from"]), P(*m["to"])
            box = (x0, y0, x1, y1); x, y = (x0 + x1) / 2, (y0 + y1) / 2
            d.rounded_rectangle(box, radius=12 * S, outline=SHADE, width=9 * S)
            d.rounded_rectangle(box, radius=12 * S, outline=GOLD, width=4 * S)
            edge = lambda dirn: (x, y1 if dirn > 0 else y0)
        if m.get("label"):
            dx, dy = m.get("offset", [0, -90])
            lx, ly = x + dx * S, y + dy * S
            tw = d.textlength(m["label"], font=f); pad, h = 10 * S, 36 * S
            below = dy > 0
            tip = edge(1 if below else -1)
            start = (lx, ly - h / 2 if below else ly + h / 2)
            d.line((*start, *tip), fill=SHADE, width=7 * S); d.line((*start, *tip), fill=GOLD, width=3 * S)
            d.rounded_rectangle((lx - tw / 2 - pad, ly - h / 2, lx + tw / 2 + pad, ly + h / 2),
                                radius=10 * S, fill=TAG, outline=GOLD, width=2 * S)
            d.text((lx, ly), m["label"], font=f, fill=GOLD, anchor="mm")
    return Image.alpha_composite(base, ov).convert("RGB").resize((WIDTH, H), Image.LANCZOS)

if __name__ == "__main__":
    spec, src_dir, out_root = sys.argv[1:4]
    for e in json.load(open(spec, encoding="utf-8")):
        out = os.path.join(out_root, e["out"]); os.makedirs(os.path.dirname(out), exist_ok=True)
        render(os.path.join(src_dir, e["src"]), e.get("marks", [])).save(out, "WEBP", quality=80, method=6)
        print(out, os.path.getsize(out) // 1024, "KB")
