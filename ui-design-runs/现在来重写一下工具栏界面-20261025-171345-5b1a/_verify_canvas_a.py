# -*- coding: utf-8 -*-
import io
p = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc\canvas-a.html"
t = io.open(p, encoding="utf-8").read()
lines = t.splitlines()
print("total lines:", len(lines), "bytes:", len(t))
for i, ln in enumerate(lines, 1):
    s = ln.strip()
    if (s.startswith("<body") or s.startswith("</body") or s.startswith("</html")
            or s.startswith("<html") or s.startswith("<style") or s.startswith("</style")
            or s.startswith("KEY-SCREENS") or s.startswith("<!-- KEY")
            or s.startswith("PART") or 'class="cv"' in ln or 'class="duo"' in ln
            or '<div class="sn">' in ln):
        print(i, ln[:80])
