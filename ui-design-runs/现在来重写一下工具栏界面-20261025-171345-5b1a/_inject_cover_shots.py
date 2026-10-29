# -*- coding: utf-8 -*-
"""生成封面三张手机位小图并注入 cover.html 的 __BASE64_N__ 占位。"""
import io, base64
from PIL import Image

run = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"
shots = [run + r"\shots\app-r1-tool.png",
         run + r"\shots\app-r1-hover.png",
         run + r"\shots\app-r1-launch.png"]
W = 236  # 封面渲染宽度

def to_b64(path):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    nw = W
    nh = round(h * nw / w)
    im = im.resize((nw, nh), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=78)
    return base64.b64encode(buf.getvalue()).decode()

html = io.open(run + r"\doc\cover.html", encoding="utf-8").read()
for i, p in enumerate(shots, 1):
    tag = "__BASE64_%d__" % i
    assert tag in html, tag + " missing"
    html = html.replace(tag, to_b64(p))
io.open(run + r"\doc\cover.html", "w", encoding="utf-8").write(html)
print("cover shots injected ok, size:", len(html))
