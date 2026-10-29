# -*- coding: utf-8 -*-
import os, time
files = [
    r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc\canvas-a.html",
    r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc\canvas-b.html",
    r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc\screens\screens-figures.html",
    r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\run.json",
    r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\_rebuild_canvas_a.py",
]
out = []
now = time.time()
for p in files:
    st = os.stat(p)
    out.append(f"{os.path.basename(p)}  mtime={time.strftime('%H:%M:%S', time.localtime(st.st_mtime))}  age={int(now-st.st_mtime)}s  size={st.st_size}")
import io
io.open(r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\_mt.log", "w", encoding="utf-8").write("\n".join(out))
print("ok")
