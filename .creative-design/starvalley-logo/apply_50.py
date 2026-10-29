# -*- coding: utf-8 -*-
"""按用户选定 50% 裁剪生成正式 favicon 各尺寸。"""
from pathlib import Path
from PIL import Image

assets = Path(r"D:\Code\StarValley\assets")
img = Image.open(assets / "starvalley-icon.png").convert("RGBA")
w, h = img.size

ratio = 0.50
half = ratio / 2
nl, nt = int(w * (0.5 - half)), int(h * (0.5 - half))
nr, nb = int(w * (0.5 + half)), int(h * (0.5 + half))
crop = img.crop((nl, nt, nr, nb))
print("裁剪区:", (nl, nt, nr, nb))

crop.resize((32, 32), Image.LANCZOS).save(assets / "favicon.png")
crop.resize((64, 64), Image.LANCZOS).save(assets / "favicon-64.png")
crop.resize((180, 180), Image.LANCZOS).save(assets / "apple-touch-icon.png")
print("已生成 32/64/180")

# 最终预览（深色背景）
view = Image.new("RGBA", (160, 160), (24, 28, 44, 255))
v = crop.resize((88, 88), Image.LANCZOS)
view.alpha_composite(v, (36, 36))
view.save(assets / "favicon-preview.png")
print("预览: favicon-preview.png")
