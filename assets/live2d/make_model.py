# -*- coding: utf-8 -*-
"""把 Live2D 模型目录打包为内嵌 data URI 的 JS 文件（离线可用，file:// 直开可加载）。

用法：
    python make_model.py <模型目录> <model3.json 文件名> [输出JS路径]
示例：
    python make_model.py assets/live2d/bluedragon 蓝龙.model3.json
"""
import base64, json, os, sys

def b64(path, mime):
    with open(path, "rb") as f:
        return "data:%s;base64," % mime + base64.b64encode(f.read()).decode()

def build(root, m3name, outpath):
    with open(os.path.join(root, m3name), "r", encoding="utf-8") as f:
        m3 = json.load(f)
    refs = m3["FileReferences"]
    for key, val in refs.items():
        if key == "Moc":
            refs[key] = b64(os.path.join(root, val), "application/octet-stream")
        elif key == "Textures":
            refs[key] = [b64(os.path.join(root, t), "image/png") for t in val]
        elif key == "Motions":
            for grp, arr in val.items():
                for m in arr:
                    m["File"] = b64(os.path.join(root, m["File"]), "application/json")
        elif key == "Expressions":
            for e in val:
                e["File"] = b64(os.path.join(root, e["File"]), "application/json")
        else:  # Physics / Pose / UserData / DisplayInfo 等单文件 json
            refs[key] = b64(os.path.join(root, val), "application/json")
    m3str = json.dumps(m3, ensure_ascii=False)
    datauri = "data:application/json;base64," + base64.b64encode(m3str.encode("utf-8")).decode()
    out = "window.SV_L2D_MODEL=" + json.dumps(datauri) + ";"
    with open(outpath, "w", encoding="utf-8") as f:
        f.write(out)
    print("written", outpath, len(out), "bytes")

if __name__ == "__main__":
    root = sys.argv[1] if len(sys.argv) > 1 else r"assets\live2d\bluedragon"
    m3name = sys.argv[2] if len(sys.argv) > 2 else "蓝龙.model3.json"
    outpath = sys.argv[3] if len(sys.argv) > 3 else r"js\vendor\live2d-model.js"
    build(root, m3name, outpath)
