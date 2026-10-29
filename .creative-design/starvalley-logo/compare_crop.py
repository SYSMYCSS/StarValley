# -*- coding: utf-8 -*-
"""三档裁剪比例预览对比：40% / 50% / 62%，深色背景模拟标签效果。"""
from pathlib import Path
from PIL import Image

assets = Path(r"D:\Code\StarValley\assets")
img = Image.open(assets / "starvalley-icon.png").convert("RGBA")
w, h = img.size

for ratio in (0.40, 0.50, 0.62):
    half = ratio / 2
    nl, nt = int(w * (0.5 - half)), int(h * (0.5 - half))
    nr, nb = int(w * (0.5 + half)), int(h * (0.5 + half))
    crop = img.crop((nl, nt, nr, nb))
    # 深色标签栏背景预览，图标显示为 88px（标签 16px 的直观放大，比例相同）
    view = Image.new("RGBA", (160, 160), (24, 28, 44, 255))
    v = crop.resize((88, 88), Image.LANCZOS)
    view.alpha_composite(v, (36, 36))
    view.save(assets / f"favicon-preview-{int(ratio*100)}.png")
    print("saved:", ratio, "裁剪区", (nl, nt, nr, nb))
