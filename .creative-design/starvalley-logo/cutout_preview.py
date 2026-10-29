# -*- coding: utf-8 -*-
"""透明 PNG 合成棋盘格预览，用于视觉自检去底效果。"""
from pathlib import Path
from PIL import Image

workdir = Path(__file__).resolve().parent
src = workdir / "cutout-transparent.png"
preview = workdir / "cutout-preview.png"

img = Image.open(src).convert("RGBA")
w, h = img.size
checker = Image.new("RGBA", (w, h), (255, 255, 255, 255))
cell = 64
for y in range(0, h, cell):
    for x in range(0, w, cell):
        if ((x // cell) + (y // cell)) % 2 == 0:
            for yy in range(y, min(y + cell, h)):
                for xx in range(x, min(x + cell, w)):
                    checker.putpixel((xx, yy), (220, 220, 225, 255))

out = Image.alpha_composite(checker, img)
# 缩小便于查看
out.thumbnail((768, 768), Image.LANCZOS)
out.save(preview)
print("preview saved:", preview, out.size)
