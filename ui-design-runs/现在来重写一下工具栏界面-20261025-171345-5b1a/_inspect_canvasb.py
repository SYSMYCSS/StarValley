# -*- coding: utf-8 -*-
import io, sys
p = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc\canvas-b.html"
t = io.open(p, encoding="utf-8").read()
lines = t.splitlines()
print("total lines:", len(lines))
print("--- head ---")
print("\n".join(lines[:16]))
print("--- markers/structure ---")
for i, ln in enumerate(lines, 1):
    s = ln.strip()
    if s.startswith("<body") or s.startswith("</body") or s.startswith("</html") or s.startswith("<html") or s.startswith("<style") or s.startswith("</style") or s.startswith("KEY-SCREENS") or s.startswith("<!-- KEY") or s.startswith("PART") or 'class="cv"' in ln:
        print(i, ln[:90])
print("--- tail ---")
print("\n".join(lines[-14:]))
