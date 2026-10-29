/* ── StarValley 背景跟随设置 UI（工具页自动注入） ───────────
 * 起始页（存在 #openPanel 设置面板）不注入，设置融入其面板；
 * 其余页面注入右下角齿轮按钮 + 小弹窗：开关 + 幅度滑块。
 * 依赖：js/bg-parallax.js 已先引入（window.SV_BGFX）。
 */
(function () {
  'use strict';
  if (!window.SV_BGFX) return;
  if (document.getElementById('openPanel')) return; // 起始页已有设置面板

  var css = '\
#bgfxBtn{position:fixed;right:18px;bottom:66px;z-index:9990;width:42px;height:42px;border-radius:50%;\
  display:grid;place-items:center;background:rgba(19,28,49,.72);backdrop-filter:blur(10px);\
  border:1px solid color-mix(in srgb,var(--accent,#ffc94d) 28%,transparent);color:var(--accent,var(--accent,#ffc94d));cursor:pointer;opacity:0;pointer-events:none;\
  transform:translateY(8px);transition:opacity .3s,transform .3s}\
#bgfxBtn.show{opacity:1;pointer-events:auto;transform:none}\
#bgfxBtn:hover{border-color:var(--accent,var(--accent,#ffc94d));box-shadow:0 0 16px color-mix(in srgb,var(--accent,#ffc94d) 25%,transparent)}\
#bgfxPanel{position:fixed;right:18px;bottom:118px;z-index:9991;width:250px;\
  background:rgba(13,20,37,.96);backdrop-filter:blur(18px);border:1px solid color-mix(in srgb,var(--accent,#ffc94d) 20%,transparent);\
  border-radius:14px;padding:16px 16px 14px;box-shadow:0 18px 50px rgba(0,0,0,.5);\
  opacity:0;pointer-events:none;transform:translateY(8px) scale(.97);transition:opacity .25s,transform .25s}\
#bgfxPanel.show{opacity:1;pointer-events:auto;transform:none}\
#bgfxPanel h4{margin:0 0 10px;font-size:13px;color:var(--accent,var(--accent,#ffc94d));letter-spacing:.1em}\
#bgfxPanel .brow{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-size:12.5px;color:rgba(255,255,255,.8)}\
#bgfxPanel .toggle{width:38px;height:20px;border-radius:10px;background:rgba(255,255,255,.14);position:relative;cursor:pointer;transition:background .3s;flex:none}\
#bgfxPanel .toggle::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .28s}\
#bgfxPanel .toggle.on{background:var(--accent,#ffc94d)}\
#bgfxPanel .toggle.on::after{left:20px}\
#bgfxPanel .srow{display:flex;align-items:center;gap:10px;font-size:12.5px;color:rgba(255,255,255,.8)}\
#bgfxPanel input[type=range]{flex:1;-webkit-appearance:none;appearance:none;height:4px;min-height:0;\
  border-radius:2px;background:transparent;outline:none;border:none;padding:0;margin:0;cursor:pointer}\
#bgfxPanel input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:rgba(255,255,255,.16)}\
#bgfxPanel input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;\
  width:14px;height:14px;margin-top:-5px;border-radius:50%;background:var(--accent,#ffc94d);\
  box-shadow:0 0 8px color-mix(in srgb,var(--accent,#ffc94d) 50%,transparent);cursor:pointer;border:none}\
#bgfxPanel input[type=range]::-moz-range-track{height:4px;border-radius:2px;background:rgba(255,255,255,.16)}\
#bgfxPanel input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;\
  background:var(--accent,#ffc94d);border:none;box-shadow:0 0 8px color-mix(in srgb,var(--accent,#ffc94d) 50%,transparent);cursor:pointer}\
#bgfxPanel .val{min-width:34px;text-align:right;font-family:monospace;color:var(--accent,var(--accent,#ffc94d))}\
#bgfxPanel .note{margin-top:10px;font-size:11px;color:rgba(255,255,255,.42);line-height:1.5}\
';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'bgfxBtn';
  btn.type = 'button';
  btn.title = '背景跟随设置';
  btn.setAttribute('aria-label', '背景跟随设置');
  btn.innerHTML = '<svg width="19" height="19" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M237.32,226.5,207,196.18a95.28,95.28,0,1,0-18.66,20.18l30.32,30.32a13.2,13.2,0,0,0,18.66-18.66ZM115.84,192a76,76,0,1,1,76-76A76.09,76.09,0,0,1,115.84,192Z"/></svg>';

  var panel = document.createElement('div');
  panel.id = 'bgfxPanel';
  panel.innerHTML = '<h4>背景跟随</h4>' +
    '<div class="brow"><span>开启跟随</span><span class="toggle" id="bgfxToggle" role="switch" aria-checked="true"></span></div>' +
    '<div class="srow"><span>幅度</span><input type="range" id="bgfxRange" min="0" max="40" step="2" value="24"><span class="val" id="bgfxVal">24px</span></div>' +
    '<div class="note">鼠标移动时，背景随鼠标方向轻微视差平移；关闭后背景静止。</div>';
  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var st = window.SV_BGFX.get();
  var toggle = panel.querySelector('#bgfxToggle');
  var range = panel.querySelector('#bgfxRange');
  var val = panel.querySelector('#bgfxVal');

  function sync() {
    var cur = window.SV_BGFX.get();
    toggle.classList.toggle('on', cur.enabled);
    toggle.setAttribute('aria-checked', String(cur.enabled));
    range.value = cur.strength;
    val.textContent = cur.strength + 'px';
  }
  sync();

  btn.addEventListener('click', function () {
    panel.classList.toggle('show');
    btn.classList.toggle('active');
  });
  toggle.addEventListener('click', function () {
    var cur = window.SV_BGFX.get();
    window.SV_BGFX.setEnabled(!cur.enabled);
    sync();
  });
  range.addEventListener('input', function () {
    window.SV_BGFX.setStrength(parseInt(range.value, 10));
    val.textContent = range.value + 'px';
  });
  document.addEventListener('click', function (e) {
    if (!panel.contains(e.target) && !btn.contains(e.target)) panel.classList.remove('show');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') panel.classList.remove('show');
  });

  /* 入场动画：页面稳定后显示齿轮 */
  requestAnimationFrame(function () {
    setTimeout(function () { btn.classList.add('show'); }, 500);
  });
})();
