# -*- coding: utf-8 -*-
"""从已确认核心母版确定性去底生成透明 PNG（色度键抠图）。

不通过重新生图获得透明版；直接处理母版位图。
"""
import io
import math
import urllib.request
from pathlib import Path

from PIL import Image

workdir = Path(__file__).resolve().parent
url = "https://aka.doubaocdn.com/s/4GzrKzJwcS"  # 核心母版（手绘星R1）
out_path = workdir / "cutout-transparent.png"

print("downloading master...")
data = urllib.request.urlopen(url, timeout=60).read()
img = Image.open(io.BytesIO(data)).convert("RGB")
w, h = img.size
print("size:", w, h)

# 采样四角背景色（纯深蓝背景区）
corners = [
    img.getpixel((3, 3)), img.getpixel((w - 4, 3)),
    img.getpixel((3, h - 4)), img.getpixel((w - 4, h - 4)),
]
bg = tuple(sum(c[i] for c in corners) // 4 for i in range(3))
print("bg color:", bg)

# 统计背景色分布的抖动幅度，确定阈值
px = img.load()
dmin, dmax = 1 << 30, -1
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        d = math.sqrt((r - bg[0]) ** 2 + (g - bg[1]) ** 2 + (b - bg[2]) ** 2)
        if d < dmin:
            dmin = d
        if d > dmax:
            dmax = d
print("bg distance range:", dmin, dmax)

soft_lo = 58
soft_hi = 105
out = Image.new("RGBA", (w, h))
out_px = out.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        d = math.sqrt((r - bg[0]) ** 2 + (g - bg[1]) ** 2 + (b - bg[2]) ** 2)
        if d <= soft_lo:
            a = 0
        elif d >= soft_hi:
            a = 255
        else:
            a = int(255 * (d - soft_lo) / (soft_hi - soft_lo))
        out_px[x, y] = (r, g, b, a)

out.save(out_path)
print("saved:", out_path)

# 统计透明比例，用于自检
alpha = out.split()[3]
hist = alpha.histogram()
opaque = sum(hist[220:])
trans = sum(hist[:30])
total = w * h
print(f"opaque%={opaque/total*100:.1f} transparent%={trans/total*100:.1f}")
