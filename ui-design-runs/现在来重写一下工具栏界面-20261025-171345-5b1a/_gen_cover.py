# -*- coding: utf-8 -*-
"""按 doc/cover.html 版式合成 1600x900 封面图 shots/cover.jpg（PIL 确定性渲染）。"""
import math
from PIL import Image, ImageDraw, ImageFilter, ImageFont

RUN = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"
W, H = 1600, 900
NIGHT0, NIGHT1 = (11, 17, 32), (19, 28, 49)      # #0B1120 -> #131C31
GOLD = (255, 201, 77)                             # #FFC94D
WHITE = (236, 240, 248)                           # #ECF0F8

FB = r"C:\Windows\Fonts\msyhbd.ttc"   # 微软雅黑 Bold
FR = r"C:\Windows\Fonts\msyh.ttc"     # 微软雅黑 Regular
FM = r"C:\Windows\Fonts\consola.ttf"  # Consolas

def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()

img = Image.new("RGB", (W, H), NIGHT0)
d = ImageDraw.Draw(img)

# ── 垂直渐变夜空 ─────────────────────────────
for y in range(H):
    t = y / (H - 1)
    c = tuple(int(a + (b - a) * t) for a, b in zip(NIGHT0, NIGHT1))
    d.line([(0, y), (W, y)], fill=c)

# ── 满版美术（hero.jpg 模糊压暗，右侧偏重） ──
try:
    hero = Image.open(RUN + r"\app\assets\hero.jpg").convert("RGB")
    # 裁成 16:9 并铺满
    hw, hh = hero.size
    tr = W / H
    if hw / hh > tr:
        nw = int(hh * tr); x0 = (hw - nw) // 2; hero = hero.crop((x0, 0, x0 + nw, hh))
    else:
        nh = int(hw / tr); y0 = (hh - nh) // 2; hero = hero.crop((0, y0, hw, y0 + nh))
    hero = hero.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(28))
    hero = hero.point(lambda v: int(v * 0.55))
    img.paste(hero, (0, 0), hero.convert("L").point(lambda v: 255))
except Exception as e:
    print("hero skip:", e)

d = ImageDraw.Draw(img, "RGBA")

# ── 12 列网格底纹 ────────────────────────────
for i in range(1, 12):
    x = W * i / 12
    d.line([(x, 0), (x, H)], fill=(236, 240, 248, 26))
for y in range(0, H, 150):
    d.line([(0, y), (W, y)], fill=(236, 240, 248, 20))

# ── 右上金色光晕 ─────────────────────────────
img = img.convert("RGBA")
halo = Image.new("RGBA", (900, 900), (0, 0, 0, 0))
hd = ImageDraw.Draw(halo)
for r in range(450, 0, -2):
    a = int(56 * (1 - r / 450) ** 2)
    hd.ellipse([450 - r, 450 - r, 450 + r, 450 + r], fill=(255, 201, 77, a))
img.alpha_composite(halo, (W - 240 - 450, -320))

d = ImageDraw.Draw(img, "RGBA")
# 压暗右侧底部，给手机档案留底
for y in range(H // 2, H):
    t = (y - H // 2) / (H // 2)
    d.line([(0, y), (W, y)], fill=(8, 12, 24, int(90 * t)))

# ── 左侧文字轴 ───────────────────────────────
PX, PY = 88, 76
f_meta = font(FM, 24)
f_sub = font(FB, 88)
f_rule = font(FR, 21)

def letter_text(draw, xy, text, fnt, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking

letter_text(d, (PX, PY), "现在来重写一下工具栏界面 · 设计方案", font(FR, 24), (236, 240, 248, 200), 6)
letter_text(d, (W - 88, PY), "工具页 · 视觉改版", font(FR, 24), (236, 240, 248, 200), 4)
# 金色分隔条
d.rectangle([PX, PY + 52, PX + 120, PY + 54], fill=GOLD)
# 主标题两行
y = PY + 96
for i, line in enumerate(["把工具页", "变成一张星图"]):
    d.text((PX, y + i * 92), line, font=f_sub, fill=(236, 240, 248, 255))
    if i == 0:
        # 第二个字点亮（星辉金）
        x0 = PX + d.textlength("把", font=f_sub)
        w1 = d.textlength("工具页", font=f_sub)
        d.text((x0, y + i * 92), "工具", font=f_sub, fill=GOLD)
# 一句话
d.text((PX, y + 2 * 92 + 14), "五个工具是一颗颗星核；悬停，点亮对应的星座。", font=f_rule, fill=(236, 240, 248, 210))
d.text((PX, y + 2 * 92 + 46), "工具页从功能列表，接回星谷的夜空。", font=f_rule, fill=(236, 240, 248, 210))

# ── 右下角 SV 水印 ───────────────────────────
f_folio = font(FB, 300)
d.text((W - 330, H - 330), "SV", font=f_folio, fill=(236, 240, 248, 16))

# ── 底部 meta ────────────────────────────────
letter_text(d, (PX, H - 64), "2026-10-25", f_meta, (236, 240, 248, 170), 4)
letter_text(d, (W - 88, H - 64), "StarValley", f_meta, (236, 240, 248, 170), 4)

# ── 右侧手机档案（三台斜向排开） ─────────────
def phone(path, w=236):
    p = Image.open(path).convert("RGB")
    h = int(p.height * w / p.width)
    p = p.resize((w, h), Image.LANCZOS)
    # 圆角蒙版
    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    r = 22
    md.rounded_rectangle([0, 0, w - 1, h - 1], radius=r, fill=255)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.paste(p, (0, 0), mask)
    return out

phones = [phone(RUN + r"\shots\doc-screens\p01.png"),
          phone(RUN + r"\shots\doc-screens\p02.png"),
          phone(RUN + r"\shots\doc-screens\p03.png")]
base_x, base_y = 1220, 250          # 右上档案区（避开光晕顶部）
for i, ph in enumerate(phones):
    ph = ph.rotate(-8, expand=True, resample=Image.BICUBIC)
    x = base_x - 40 * i
    y = base_y + 70 * i
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    bbox = [x - 14, y + 18, x + ph.width + 14, y + ph.height + 22]
    sd.rounded_rectangle(bbox, radius=30, fill=(0, 0, 0, 120))
    sh = sh.filter(ImageFilter.GaussianBlur(16))
    img.alpha_composite(sh, (0, 0))
    img.alpha_composite(ph, (x, y))

img.convert("RGB").save(RUN + r"\shots\cover.jpg", "JPEG", quality=90)
print("cover.jpg saved:", img.size)
