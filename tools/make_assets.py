#!/usr/bin/env python3
"""Generate logo.svg, print.png and demo.gif for this agent (PIL only)."""
import math, os
from PIL import Image, ImageDraw, ImageFont

CFG = {'n': 1433, 'name': 'SETI Signal Lab', 'accent': '#22d3ee', 'accent2': '#818cf8', 'motif': 'waterfall', 'kpis': [('Signals', '8'), ('Candidates', '2'), ('Watch list', '2'), ('Best score', '89')], 'sub': 'Waterfall spectrogram, synthetic candidates'}
HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "..", "assets")
os.makedirs(ASSETS, exist_ok=True)

def hx(c):
    c = c.lstrip("#"); return tuple(int(c[i:i+2], 16) for i in (0, 2, 4))

ACC, ACC2 = hx(CFG["accent"]), hx(CFG["accent2"])
BG, CARD, TXT, MUT = (7, 9, 15), (24, 30, 44), (241, 245, 249), (168, 182, 200)

def font(size, bold=False):
    names = ["DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf",
             "/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if bold else "")]
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            pass
    return ImageFont.load_default()

def motif(d, box, t=0.0):
    x0, y0, x1, y1 = box; w, h = x1 - x0, y1 - y0; m = CFG["motif"]
    if m == "dome":
        cx, base, r = (x0 + x1) // 2, y1 - 30, int(min(w, h) * 0.42)
        d.rectangle([x0 + 20, base, x1 - 20, base + 14], fill=(120, 53, 45))
        for i in range(5):
            rr = r - i * 16
            d.arc([cx - rr, base - rr, cx + rr, base + rr], 180, 360, fill=ACC if i == 0 else (90, 70, 80), width=5)
        d.rectangle([cx - 52, base - 86, cx + 52, base], outline=ACC2, width=4)
        d.ellipse([cx - 14, base - 66, cx + 14, base - 38], fill=ACC2)
        for i, dx in enumerate((-150, -105, 105, 150)):
            hh = 46 + 18 * math.sin(t * 6 + i)
            d.rectangle([cx + dx - 16, base - hh, cx + dx + 16, base], fill=(52, 64, 84), outline=ACC, width=2)
        d.ellipse([x0 + 46, y0 + 26, x0 + 74, y0 + 54], fill=(226, 232, 240))
    elif m == "dials":
        for i in range(3):
            cx = x0 + int(w * (0.22 + 0.28 * i)); cy = (y0 + y1) // 2; r = int(min(w, h) * 0.17)
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(70, 85, 110), width=10)
            frac = 0.25 + 0.2 * i + 0.08 * math.sin(t * 6 + i * 2)
            d.arc([cx - r, cy - r, cx + r, cy + r], 135, 135 + 270 * frac, fill=ACC if i != 1 else ACC2, width=10)
            ang = math.radians(135 + 270 * frac)
            d.line([cx, cy, cx + r * 0.72 * math.cos(ang), cy + r * 0.72 * math.sin(ang)], fill=TXT, width=5)
            d.ellipse([cx - 8, cy - 8, cx + 8, cy + 8], fill=TXT)
        d.ellipse([x0 + w // 2 - 34, y0 + 18, x0 + w // 2 + 34, y0 + 86], fill=(30, 80, 60), outline=ACC, width=3)
    elif m == "ruler":
        y = (y0 + y1) // 2
        d.line([x0 + 30, y, x1 - 30, y], fill=(90, 105, 135), width=4)
        for i in range(21):
            x = x0 + 30 + (w - 60) * i // 20
            d.line([x, y, x, y - (26 if i % 5 == 0 else 13)], fill=MUT, width=3)
        for i, frac in enumerate((0.06, 0.3, 0.55, 0.82)):
            x = x0 + 30 + (w - 60) * frac
            d.ellipse([x - 13, y - 72, x + 13, y - 46], fill=ACC if i % 2 == 0 else ACC2)
            d.line([x, y - 46, x, y], fill=ACC, width=2)
        px = x0 + 30 + (w - 60) * (0.08 + 0.8 * t)
        d.polygon([(px, y + 34), (px + 34, y + 48), (px, y + 62), (px + 10, y + 48)], fill=TXT)
        for i in range(40):
            sx = x0 + (i * 137) % max(w - 40, 1) + 20; sy = y0 + (i * 89) % max(h - 40, 1) + 20
            d.ellipse([sx, sy, sx + 3, sy + 3], fill=(148, 163, 184))
    else:  # waterfall
        rows, cols = 16, 44
        cw, ch = (w - 40) / cols, (h - 40) / rows
        for r in range(rows):
            for c in range(cols):
                v = (math.sin(c * 1.7 + r * 2.3) + math.sin(c * 0.31 - r)) / 2
                line = abs(c - (10 + r * 0.9 + t * 6)) < 1.2
                col = ACC if line else (int(16 + 26 * (v + 1)), int(30 + 40 * (v + 1)), int(58 + 60 * (v + 1)))
                d.rectangle([x0 + 20 + c * cw, y0 + 20 + r * ch, x0 + 20 + (c + 1) * cw - 1, y0 + 20 + (r + 1) * ch - 1], fill=col)

def frame(W, H, t=0.0):
    if (W, H) != (1200, 750):
        return frame(1200, 750, t).resize((W, H), Image.LANCZOS)
    img = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(img)
    d.ellipse([-W // 3, -H // 2, W // 2, H // 3], fill=tuple(c // 4 for c in ACC))
    d.rounded_rectangle([36, 30, 250, 78], 24, fill=CARD, outline=(70, 85, 110))
    d.text((58, 42), "ARA %d" % CFG["n"], font=font(26, True), fill=TXT)
    for i, lab in enumerate(("EN", "PT", "ES")):
        bx = W - 250 + i * 72
        d.rounded_rectangle([bx, 30, bx + 62, 78], 24, fill=ACC if i == 0 else CARD)
        d.text((bx + 16, 43), lab, font=font(22, True), fill=(10, 14, 22) if i == 0 else TXT)
    d.text((40, 104), CFG["name"], font=font(46, True), fill=TXT)
    d.text((42, 164), CFG["sub"], font=font(23), fill=MUT)
    d.rounded_rectangle([40, 216, W - 40, H - 150], 28, fill=CARD, outline=(70, 85, 110))
    motif(d, (70, 240, W - 70, H - 175), t)
    kw = (W - 80 - 3 * 16) // 4
    for i, (lab, val) in enumerate(CFG["kpis"]):
        x = 40 + i * (kw + 16); y = H - 128
        d.rounded_rectangle([x, y, x + kw, y + 92], 20, fill=CARD, outline=(70, 85, 110))
        d.text((x + 18, y + 12), lab.upper(), font=font(17), fill=MUT)
        shown = val if t == 0 else val
        d.text((x + 18, y + 40), shown, font=font(34, True), fill=ACC)
    return img

def logo():
    m = CFG["motif"]; a, a2 = CFG["accent"], CFG["accent2"]
    shapes = {
      "dome": '<path d="M20 88 A40 40 0 0 1 100 88" fill="none" stroke="%s" stroke-width="7"/><rect x="46" y="62" width="28" height="26" rx="4" fill="none" stroke="%s" stroke-width="5"/><line x1="12" y1="94" x2="108" y2="94" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>' % (a, a2),
      "dials": '<circle cx="60" cy="60" r="40" fill="none" stroke="#334155" stroke-width="10"/><path d="M32 88 A40 40 0 0 1 88 32" fill="none" stroke="%s" stroke-width="10" stroke-linecap="round"/><line x1="60" y1="60" x2="82" y2="42" stroke="%s" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="60" r="7" fill="#f1f5f9"/>' % (a, a2),
      "ruler": '<line x1="14" y1="72" x2="106" y2="72" stroke="%s" stroke-width="6" stroke-linecap="round"/><path d="M24 72v-16M48 72v-10M72 72v-16M96 72v-10" stroke="%s" stroke-width="5"/><circle cx="30" cy="34" r="10" fill="%s"/><circle cx="78" cy="26" r="7" fill="%s"/><polygon points="52,88 88,96 52,104 62,96" fill="#f1f5f9"/>' % (a, a2, a, a2),
      "waterfall": "".join('<rect x="%d" y="%d" width="16" height="16" rx="3" fill="%s" opacity="%.2f"/>' % (16 + (i % 5) * 18, 16 + (i // 5) * 18, a if i % 6 == 0 else "#164e63", 0.45 + (i % 4) * 0.15) for i in range(25)),
    }[m]
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">'
           '<rect width="120" height="120" rx="26" fill="#07090f"/>' + shapes + "</svg>\n")
    open(os.path.join(ASSETS, "logo.svg"), "w").write(svg)

logo()
frame(1200, 750).save(os.path.join(ASSETS, "print.png"))
frames = [frame(720, 450, i / 12) for i in range(12)]
frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True, append_images=frames[1:],
               duration=140, loop=0)
print("assets ok: logo.svg print.png demo.gif")
