# -*- coding: utf-8 -*-
"""下载透明底图标到项目本地，生成 favicon 与 apple-touch-icon 尺寸。"""
import io
import urllib.request
from pathlib import Path

from PIL import Image

assets = Path(r"D:\Code\StarValley\assets")
url = "https://aka.doubaocdn.com/s/opt1qETwtP"  # 透明底版 PNG

data = urllib.request.urlopen(url, timeout=60).read()
img = Image.open(io.BytesIO(data)).convert("RGBA")
print("source:", img.size)

# 原尺寸透明底留存
img.save(assets / "starvalley-icon.png")
# favicon 32px
fav = img.copy()
fav.thumbnail((32, 32), Image.LANCZOS)
fav.save(assets / "favicon.png")
# apple-touch-icon 180px
at = img.copy()
at.thumbnail((180, 180), Image.LANCZOS)
at.save(assets / "apple-touch-icon.png")
print("saved:", assets / "starvalley-icon.png", assets / "favicon.png", assets / "apple-touch-icon.png")
