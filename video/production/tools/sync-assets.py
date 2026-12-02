#!/usr/bin/env python3
# Copy the house assets the piece draws into <piece>/assets/, resized to the size they are shown at.
# The build embeds every file in assets/ into index.html (animate warns above ~12 MB), so keep only what scenes use.
# Source of truth stays in ../../assets (house-data/assets); assets/ here is generated — never edit it by hand.
#   usage: python3 video/production/tools/sync-assets.py        (from house-data/)
import json, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); PIECE = os.path.dirname(HERE); HD = os.path.dirname(os.path.dirname(PIECE))
OUT = os.path.join(PIECE, 'assets'); os.makedirs(OUT, exist_ok=True)
members = sorted(json.load(open(os.path.join(HD, 'data', 'members.json')))['members'], key=lambda m: m['logo_seat'])
jobs = []
for m in members:                                    # head crops (520x520, from portrait_full.png)
    jobs.append((m['assets']['head_cutout'], f"head-{m['logo_seat']:02d}.png", 520))
for i in range(1, 9):                                # full-body cut-outs for the crew scenes (made from portrait_full.png, kept in ../cutouts/)
    jobs.append((os.path.join(PIECE, 'cutouts', f'person-{i:02d}.png'), f'person-{i:02d}.png', 1024))
for u in ['ku', 'kmitl', 'tu', 'kku', 'bu', 'kmutt', 'utcc']:
    jobs.append((f'assets/universities/{u}.png', f'uni-{u}.png', 200))
els = sorted(f for f in os.listdir(os.path.join(HD, 'assets/logo/elements')) if f[:2].isdigit())
for f in els:                                        # 01..07 logo elements (shot 13)
    jobs.append((f'assets/logo/elements/{f}', f'el-{f[:2]}.png', 480))
jobs.append(('assets/logo/house-logo.png', 'logo.png', 1000))   # shot 14
jobs.append(('assets/logo/elements/extra_small-ship.png', 'ship.png', 360))   # shot 2
total = 0
for src, dst, px in jobs:
    im = Image.open(os.path.join(HD, src)); im.thumbnail((px, px), Image.LANCZOS)
    p = os.path.join(OUT, dst); im.save(p, optimize=True); total += os.path.getsize(p)
    print(f'{dst:14s} {im.size[0]}x{im.size[1]}  <- {src}')
print(f'{len(jobs)} files, {total/1e6:.1f} MB in {os.path.relpath(OUT)}')
if total > 12e6: sys.exit('too big for one index.html: shrink the sizes above')
