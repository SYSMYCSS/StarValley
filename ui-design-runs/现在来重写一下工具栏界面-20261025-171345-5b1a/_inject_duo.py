import io, sys

p = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc"
t = io.open(p + r"\canvas-a.html", encoding="utf-8").read()
old = io.open(p + r"\img\old-tool.b64.txt", encoding="utf-8").read().strip()
new = io.open(p + r"\img\app-r2-tool.b64.txt", encoding="utf-8").read().strip()
assert "__OLDIMG__" in t and "__NEWIMG__" in t, "placeholders missing"
t = t.replace("__OLDIMG__", old).replace("__NEWIMG__", new)
io.open(p + r"\canvas-a.html", "w", encoding="utf-8").write(t)
print("injected ok, size:", len(t))
