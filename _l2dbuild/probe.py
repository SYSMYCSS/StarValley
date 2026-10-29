# -*- coding: utf-8 -*-
import re
d = open(r"D:\Code\MY\Desktop\QRCODE\index.html", encoding="utf-8", errors="replace").read()
out = []
out.append("len: %d" % len(d))
out.append("src refs: " + str(re.findall(r"<script[^>]*src=([^ >]+)", d)))
out.append("qrcode mentions: " + str(len(re.findall(r"qrcode", d, re.I))))
m = re.search(r"<script>", d)
out.append("inline script at: %d" % (m.start() if m else -1))
open(r"D:\Code\StarValley\_q.txt", "w", encoding="utf-8").write("\n".join(out))
print("ok")
