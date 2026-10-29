# -*- coding: utf-8 -*-
"""中心裁剪版：以画面中心裁 60% 区域（框住主星+两小星），再缩放各尺寸。"""
from pathlib import Path
from PIL import Image

assets = Path(r"D:\Code\StarValley\assets")
img = Image.open(assets / "starvalley-icon.png").convert("RGBA")
w, h = img.size

ratio = 0.62  # 保留画面中心 62%
half = ratio / 2
nl, nt = int(w * (0.5 - half)), int(h * (0.5 - half))
nr, nb = int(w * (0.5 + half)), int(h * (0.5 + half))
crop = img.crop((nl, nt, nr, nb))
print("裁剪区:", (nl, nt, nr, nb))

# 放大检查星形占比：统计裁剪区内 alpha 稠密区
a = crop.split()[3]
bbox = a.getbbox()
print("裁剪区内不透明包围盒:", bbox)

sq = crop
sq.resize((32, 32), Image.LANCZOS).save(assets / "favicon.png")
sq.resize((64, 64), Image.LANCZOS).save(assets / "favicon-64.png")
sq.resize((180, 180), Image.LANCZOS).save(assets / "apple-touch-icon.png")
print("已生成 32/64/180")

view = Image.new("RGBA", (256, 256), (24, 28, 44, 255))
v = sq.resize((128, 128), Image.LANCZOS)
view.alpha_composite(v, (64, 64))
view.save(assets / "favicon-preview.png")
print("预览: favicon-preview.png")
