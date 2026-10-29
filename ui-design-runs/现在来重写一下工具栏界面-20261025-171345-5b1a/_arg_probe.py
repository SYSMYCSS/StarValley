# -*- coding: utf-8 -*-
import argparse, sys
ap = argparse.ArgumentParser()
ap.add_argument("--upload-map")
a = ap.parse_args()
print("RECEIVED:", repr(a.upload_map))
print("len:", len(a.upload_map or ""))
