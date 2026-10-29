# -*- coding: utf-8 -*-
"""把 _upload_map.txt 解析成 upload 收据写入 run.json（绕开 pwsh 剥引号问题）。"""
import io, json, sys
sys.path.insert(0, r"C:\Users\10525\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.skills\doubao-ui-design\scripts")
import deliver

run = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"
raw = io.open(run + r"\_upload_map.txt", encoding="utf-8").read()
umap = deliver.parse_upload_map(raw)
assert umap, "parse failed"
rj = run + r"\run.json"
data = json.load(io.open(rj, encoding="utf-8"))
data.setdefault("receipts", {}).setdefault("upload", []).append({"map": umap, "n": len(umap)})
io.open(rj, "w", encoding="utf-8").write(json.dumps(data, ensure_ascii=False, indent=2))
print("receipt added:", len(umap))
for k, v in umap.items():
    print(" ", v, "<-", k)
