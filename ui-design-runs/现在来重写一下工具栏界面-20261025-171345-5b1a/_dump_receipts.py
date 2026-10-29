# -*- coding: utf-8 -*-
import io, json
run = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"
r = json.load(io.open(run + r"\run.json", encoding="utf-8"))
rec = r.get("receipts") or {}
out = []
for kind, items in rec.items():
    out.append(f"== {kind} ({len(items)}) ==")
    for it in items:
        if kind in ("observe", "check", "pack", "publish", "shot"):
            out.append("  " + json.dumps({k: v for k, v in it.items() if k in ("url", "path", "observed", "count", "resolved", "blocked", "report", "n", "documentId", "source", "stage", "mode")}, ensure_ascii=False)[:220])
io.open(run + r"\_receipts.log", "w", encoding="utf-8").write("\n".join(out))
print("ok")
