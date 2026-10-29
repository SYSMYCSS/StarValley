# -*- coding: utf-8 -*-
import re, json
d = open(r"D:\Code\MY\Desktop\APICollect\script.js", encoding="utf-8", errors="replace").read()
m = re.search(r"const\s+SEED\s*=\s*(\[.*?\]);", d, re.S)
print("SEED match:", bool(m))
if m:
    arr = m.group(1)
    open(r"D:\Code\StarValley\_l2dbuild\seed_raw.js", "w", encoding="utf-8").write(arr)
    # 统计条目数（粗略：id 字段个数）
    ids = re.findall(r"id:\s*['\"]([^'\"]+)", arr)
    print("items:", len(ids))
    cats = re.findall(r"category:\s*['\"]([^'\"]+)", arr)
    from collections import Counter
    print(Counter(cats))
