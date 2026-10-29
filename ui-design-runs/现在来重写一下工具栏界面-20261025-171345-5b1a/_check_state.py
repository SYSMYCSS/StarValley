# -*- coding: utf-8 -*-
import io, hashlib, os
run = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a\doc"
for name in ("canvas-a.html", "canvas-b.html"):
    p = os.path.join(run, name)
    t = io.open(p, encoding="utf-8").read()
    lines = t.splitlines()
    keys = [i for i, ln in enumerate(lines, 1) if "KEY-SCREENS" in ln]
    body = [i for i, ln in enumerate(lines, 1) if ln.strip().startswith("<body")]
    html_end = [i for i, ln in enumerate(lines, 1) if ln.strip() == "</html>"]
    style_tags = [i for i, ln in enumerate(lines, 1) if ln.strip().startswith("<style") or ln.strip().startswith("</style")]
    print(f"{name}: {len(lines)} lines, {len(t)} B, sha={hashlib.sha256(t.encode('utf-8')).hexdigest()[:12]}")
    print("  body:", body, "html_end:", html_end, "KEY-SCREENS lines:", keys[:6], "style tags:", style_tags)
    # 判断是否为完整 HTML
    ok = bool(body) and bool(html_end) and style_tags and style_tags[-1].__class__ == int and lines[style_tags[0]-1].strip() == "<style>"
    # 简单判断 head 是否在 style 后还有完整 body
    print("  head-snippet:", lines[11][:60] if len(lines) > 11 else "?")
