# -*- coding: utf-8 -*-
"""向 Canvas Workspace 提交单个对象的通用脚本（Windows 兼容）。

用法: python -X utf8 submit_item.py <xml文件> <命令名:create|update>
从 stdin 读取 XML 传给 design-cli，保存 stdout/stderr/退出码证据文件。
"""
import json
import subprocess
import sys
from pathlib import Path

workdir = Path(__file__).resolve().parent
xml_path = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else (workdir / "item.xml")
command = sys.argv[2] if len(sys.argv) > 2 else "create"
workspace_id = "cws_59588025316761090"

xml_text = xml_path.read_text(encoding="utf-8-sig")
payload = xml_text.encode("utf-8")
if not xml_text.strip() or len(payload) > 1024 * 1024:
    raise SystemExit("XML 为空或超过单次 1MB 上限，未提交。")

argv = ["design-cli", "design-workspace", "+" + command,
        "--canvas-workspace-id", workspace_id, "--input", "-"]

try:
    result = subprocess.run(
        argv, input=payload, shell=False, cwd=str(workdir),
        capture_output=True, timeout=120,
    )
except subprocess.TimeoutExpired as exc:
    (workdir / f"submit-{command}-timeout.stdout.bin").write_bytes(exc.stdout or b"")
    (workdir / f"submit-{command}-timeout.stderr.bin").write_bytes(exc.stderr or b"")
    raise SystemExit("写入超时，结果未知；先恢复查询，不直接重试。")

(workdir / f"submit-{command}.stdout.bin").write_bytes(result.stdout)
(workdir / f"submit-{command}.stderr.bin").write_bytes(result.stderr)
(workdir / f"submit-{command}.exitcode.txt").write_text(str(result.returncode), encoding="utf-8")

if result.returncode != 0:
    raise SystemExit(f"CLI 退出码 {result.returncode}；按已保存响应确认状态。")

response = json.loads(result.stdout.decode("utf-8", errors="strict"))
if not isinstance(response, dict) or response.get("code") != 0:
    raise SystemExit("响应未确认成功，停止后续写入并确认状态。")

xml_data = response.get("xml_data")
if not isinstance(xml_data, str) or not xml_data.strip():
    raise SystemExit("响应不完整，结果未知；先恢复查询。")

print(xml_data)
