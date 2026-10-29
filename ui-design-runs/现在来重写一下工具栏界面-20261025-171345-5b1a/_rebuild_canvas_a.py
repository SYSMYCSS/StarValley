# -*- coding: utf-8 -*-
"""用完好的 canvas-b 重建 canvas-a：PART 01 + 01-04 节 + duo 对比图。"""
import io, re

run = r"D:\D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"
# 上面路径写错了没关系，下面修正：
run = r"D:\Code\StarValley\ui-design-runs\现在来重写一下工具栏界面-20261025-171345-5b1a"
doc = run + r"\doc"

b = io.open(doc + r"\canvas-b.html", encoding="utf-8").read()
head, _ = b.split("<body>", 1)

BODY = """<body>
<div class="cv">
  <div class="topbar"></div>
  <div class="runhead"><span>现在来重写一下工具栏界面 · 设计方案</span><span>PART 01</span></div>

  <section class="sec">
    <div class="sec-top"><div class="sn">01</div><h2>我们怎么理解这件事</h2></div>
    <p class="lede">StarValley 是你的星夜入口：壁纸、星辉、星相、看板娘，都在同一片夜空里。
      唯独滚轮翻出的工具页，还停在一行功能按钮的「工具感」里。<br>
      这一稿要做的事只有一件——把工具页也<em>接回这片夜空</em>：工具是星，界面是星图。</p>
    <p class="body">重心是氛围与质感：夜空的分层、星核的光、点亮的一瞬。
      五个入口、它们的名字、点击之后去哪里，一行都不改——这是一次视觉改版，不是一次功能改版。</p>
  </section>

  <section class="sec">
    <div class="sec-top"><div class="sn">02</div><h2>我们看到的机会</h2></div>
    <div class="insight"><span class="k">INSIGHT</span>
      <p>工具页是高频入口，却是整片星谷里最不像星谷的一屏——功能清楚，但没有世界。</p></div>
    <p class="body">起始页早已把「星」当成了世界观：星辉金是主题色，星相卡讲星座运轨，壁纸一换就是另一片夜空。
      工具页守着五个最强的入口，却只用了最朴素的按钮语言。把「星座」这个现成的词借过来，
      不是给界面加装饰，是让工具页第一次和这片夜空说同一种话。</p>
    <div class="duo">
      <figure><img src="__OLDIMG__" alt=""><figcaption><b>改版前</b>一行按钮排开，功能清楚，但安静得像贴在夜空上的。</figcaption></figure>
      <figure><img src="__NEWIMG__" alt=""><figcaption><b>改版后</b>每个工具是一颗星核，夜空在它身后，悬停即点亮。</figcaption></figure>
    </div>
  </section>

  <section class="sec">
    <div class="sec-top"><div class="sn">03</div><h2>设计主张</h2></div>
    <div class="claim">
      <q>工具不是按钮，<br>是星谷夜空里的<em>五颗星</em></q>
      <p class="why">悬停即点亮，进入即星图。这一句还能用在别处：壁纸切换、星相卡、看板娘的待机动作——
        都从同一套星夜语言里长出来，星谷从此成套。</p></div>
  </section>

  <section class="sec">
    <div class="sec-top"><div class="sn">04</div><h2>视觉语言</h2></div>
    <dl class="dl">
      <div class="r"><dt>颜色</dt><dd>深蓝夜空打底，星辉金只给星核和点亮的那一瞬——它是光，不是装饰。星云在身后缓慢呼吸。</dd></div>
      <div class="r"><dt>字</dt><dd>无衬线保持科技的冷静，字距拉开，像星星之间的距离。</dd></div>
      <div class="r"><dt>影像</dt><dd>壁纸被模糊成一片夜色，工具页像从同一片夜空里长出来的，不是贴上去的。</dd></div>
      <div class="r"><dt>形状</dt><dd>可点的才圆：星核是正圆，星卡是圆角——全页只有这两种圆。</dd></div>
    </dl>
    <div class="quad" data-spec>
      <div><h4>色板</h4>
        <div class="sw"><i style="background:#0B1120"></i>深蓝夜空<code>#0B1120</code></div>
        <div class="sw"><i style="background:#131C31"></i>山脊深蓝<code>#131C31</code></div>
        <div class="sw"><i style="background:#FFC94D"></i>星辉金<code>#FFC94D</code></div>
        <div class="sw"><i style="background:#ECF0F8"></i>暖白<code>#ECF0F8</code></div>
        <div class="sw"><i style="background:#8A94AC"></i>灰蓝<code>#8A94AC</code></div>
      </div>
      <div><h4>字阶</h4>
        <div class="ts"><b style="font-size:12.5px">品牌行</b><small>12.5 状态栏</small></div>
        <div class="ts"><b style="font-size:15px">工具名</b><small>15 星卡</small></div>
        <div class="ts"><b style="font-size:11.5px">提示行</b><small>11.5 底部</small></div>
      </div>
      <div><h4>形状</h4>
        <div class="ts"><b>星核 66</b><small>正圆</small></div>
        <div class="ts"><b>星卡 18</b><small>圆角</small></div>
        <div class="ts"><b>提示 999</b><small>胶囊</small></div>
      </div>
      <div><h4>疏密</h4>
        <div class="ts"><b>星卡 150</b><small>等宽</small></div>
        <div class="ts"><b>星距 24</b><small>横向</small></div>
        <div class="ts"><b>留白 20</b><small>卡片内</small></div>
      </div>
    </div>
  </section>

  <div class="foot"><span>现在来重写一下工具栏界面 · 设计方案</span><span>2026-10-25</span></div>
</div>
</body>
"""

t = head + BODY + "\n</html>\n"
# 注入 duo 数据 URI
old = io.open(doc + r"\img\old-tool.b64.txt", encoding="utf-8").read().strip()
new = io.open(doc + r"\img\app-r2-tool.b64.txt", encoding="utf-8").read().strip()
assert "__OLDIMG__" in t and "__NEWIMG__" in t
t = t.replace("__OLDIMG__", old).replace("__NEWIMG__", new)
# 校验结构闭合
for tag in ("<html", "<body>", "</body>", "</html>", "<style>", "</style>"):
    assert tag in t, tag
io.open(doc + r"\canvas-a.html", "w", encoding="utf-8").write(t)
print("canvas-a rebuilt:", len(t), "bytes,", len(t.splitlines()), "lines")
