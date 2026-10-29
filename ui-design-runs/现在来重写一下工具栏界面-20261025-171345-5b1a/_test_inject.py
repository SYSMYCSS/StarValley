# -*- coding: utf-8 -*-
"""复现 ship 的注入目标判定：对刚重建的 canvas-a 调用 inject_key_screens。"""
import io, sys, importlib.util, pathlib

sc = r"C:\Users\10525\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.skills\doubao-ui-design\scripts"
run = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"

spec = importlib.util.spec_from_file_location("uimod", sc + r"\ui.py")
uimod = importlib.util.module_from_spec(spec)
sys.path.insert(0, sc)
spec.loader.exec_module(uimod)

canvas = pathlib.Path(run + r"\doc\canvas-a.html")
fragment = io.open(run + r"\doc\screens\screens-figures.html", encoding="utf-8").read()
how = uimod.inject_key_screens(canvas, fragment)
print("inject returned:", repr(how))
t = canvas.read_text(encoding="utf-8")
print("has KEY_START:", uimod.KEY_START in t, " has KEY_END:", uimod.KEY_END in t)
print("has <body>:", "<body>" in t, " has </html>:", "</html>" in t)
