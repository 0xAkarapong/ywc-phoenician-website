# Place a cut-out (RGBA) figure on a pure-white 1792x2400 (3:4) canvas.
# Head starts 10% from the top, shoes end 8% from the bottom, soft shadow under the feet.
# usage: python3 compose_portrait.py cutout.png portrait_full.png
import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

src, out = sys.argv[1], sys.argv[2]
W, H = 1792, 2400
TOP, BOTTOM = 0.10, 0.08

im = Image.open(src).convert("RGBA")
a = np.asarray(im)[:, :, 3]
ys, xs = np.where(a > 24)
subj = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
target_h = int(H * (1 - TOP - BOTTOM))
s = target_h / subj.height
subj = subj.resize((max(1, round(subj.width * s)), target_h), Image.LANCZOS)

sa = np.asarray(subj)[:, :, 3]
band = sa[int(target_h * 0.25):int(target_h * 0.60)]
bx = np.where((band > 24).any(0))[0]
cx = (bx.min() + bx.max()) / 2
px, py = round(W / 2 - cx), int(H * TOP)

canvas = Image.new("RGBA", (W, H), (255, 255, 255, 255))
feet = sa[int(target_h * 0.95):]
fx = np.where((feet > 24).any(0))[0]
fw = fx.max() - fx.min()
sh = Image.new("L", (W, H), 0)
ImageDraw.Draw(sh).ellipse(
    (px + (fx.min() + fx.max()) / 2 - fw * 0.62, py + target_h - 22,
     px + (fx.min() + fx.max()) / 2 + fw * 0.62, py + target_h + 22), fill=95)
sh = sh.filter(ImageFilter.GaussianBlur(22))
canvas.paste(Image.new("RGBA", (W, H), (60, 60, 60, 255)), (0, 0), sh)
canvas.alpha_composite(subj, (px, py))
canvas.convert("RGB").save(out, optimize=True)
print("saved", out, canvas.size)
