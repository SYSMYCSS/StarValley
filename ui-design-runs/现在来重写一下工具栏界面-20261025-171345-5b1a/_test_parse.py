# -*- coding: utf-8 -*-
import re, sys
sys.path.insert(0, r"C:\Users\10525\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.skills\doubao-ui-design\scripts")
import deliver

raw = r'''{"uri":"https://aka.doubaocdn.com/s/jN6QLc94SA","mimeType":"","text":"cover.jpg","path":"D:\\Code\\StarValley\\ui-design-runs\\现在来重写一下工具栏界面-20261025-171345-5b1a\\shots\\cover.jpg"}
{"uri":"https://aka.doubaocdn.com/s/e2ooDUvG4I","mimeType":"","text":"hero.jpg","path":"D:\\Code\\StarValley\\ui-design-runs\\现在来重写一下工具栏界面-20261025-171345-5b1a\\app\\assets\\hero.jpg"}
'''
out = deliver.parse_upload_map(raw)
print("parsed:", out)
