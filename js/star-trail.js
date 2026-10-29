/* ── StarValley 鼠标星轨 · 星座线引擎（首页 + 工具页全屏生效） ──────────
 * 鼠标移动时沿途生成星点，邻近星点之间连出星座线，
 * 星点与连线随时间淡出消散；颜色实时跟随主题色 --accent。
 * 设置：localStorage('sv-trail') = {enabled:bool, strength:0..100}
 *       window.SV_TRAIL.get() / setEnabled(v) / setStrength(v)
 * 说明：canvas 固定全屏、pointer-events:none，不拦截任何交互；
 *       与背景视差（bg-parallax.js）各自监听 mousemove，互不干扰；
 *       用户系统开启"减少动态效果"且从未改过设置时，默认不启用。
 */
(function () {
  'use strict';
  var KEY = 'sv-trail';
  var cfg = { enabled: true, strength: 60 };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var o = JSON.parse(raw);
      if (o && typeof o.enabled === 'boolean') cfg.enabled = o.enabled;
      if (o && typeof o.strength === 'number') {
        cfg.strength = Math.max(0, Math.min(100, o.strength));
      }
    }
  } catch (e) { /* 存储不可用时用默认值 */ }

  var canvas = document.getElementById('starTrail');
  if (!canvas) return; /* 页面没有画布容器时静默退出 */
  var ctx = canvas.getContext('2d');

  var W = 0, H = 0;
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  /* ── 强度映射：0..100 → 密度 / 连线距离 / 寿命 / 透明度 / 粒子上限 ── */
  function s01() { return cfg.strength / 100; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function stepDensity()  { return lerp(96, 26, s01()); }     /* 生成间隔 px，越小越密 */
  function linkDist()     { return lerp(80, 240, s01()); }    /* 星座线距离阈值 */
  function maxLife()      { return lerp(700, 2100, s01()); }  /* 粒子寿命 ms */
  function alphaScale()   { return lerp(0.26, 0.6, s01()); }
  function maxParticles() { return Math.round(lerp(40, 150, s01())); }

  var ps = [];               /* 活动粒子池 */
  var lastPt = null;         /* 上一颗星位置（间距控制） */
  var raf = null, running = false;

  function accentRGB() {
    var s = window.SV_ACCENT_RGB || '255,201,77';
    return 'rgba(' + s + ',';
  }

  function spawn(x, y, t) {
    var white = Math.random() < 0.2;   /* 少量白色星点缀 */
    ps.push({
      x: x, y: y,
      r: 0.7 + Math.random() * 1.7 * (0.5 + s01() * 0.5),
      white: white,
      born: t,
      life: maxLife() * (0.6 + Math.random() * 0.4),
      a: 0.35 + Math.random() * 0.5
    });
    if (ps.length > maxParticles()) ps.shift();
  }

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    if (!cfg.enabled) return;
    ctx.clearRect(0, 0, W, H);

    var i, j, p, q, age, dx, dy, d2, k;
    var dMax = linkDist(), dMax2 = dMax * dMax;
    var asc = alphaScale();

    /* ① 星座线（先画，压在星点下面）：邻近且都在寿命内的粒子连线，随距离与寿命淡出 */
    ctx.lineWidth = 1;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      age = (now - p.born) / p.life;
      if (age >= 1) continue;
      for (j = i + 1; j < ps.length; j++) {
        q = ps[j];
        age = (now - q.born) / q.life;
        if (age >= 1) continue;
        dx = p.x - q.x; dy = p.y - q.y;
        d2 = dx * dx + dy * dy;
        if (d2 > dMax2) continue;
        k = (1 - d2 / dMax2) * (1 - age) * asc * 0.4;
        if (k <= 0.004) continue;
        ctx.strokeStyle = accentRGB() + k.toFixed(3) + ')';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }

    /* ② 星点：静止锚定在鼠标轨迹上，随寿命淡出 */
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      age = (now - p.born) / p.life;
      if (age >= 1) { ps.splice(i, 1); i--; continue; }
      var alpha = (1 - age) * p.a * asc;
      if (alpha > 0.01) {
        ctx.fillStyle = p.white
          ? 'rgba(255,255,255,' + alpha.toFixed(3) + ')'
          : accentRGB() + alpha.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      }
    }
  }

  function wake() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() {
    running = false;
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    ctx.clearRect(0, 0, W, H);
    ps.length = 0; lastPt = null;
  }

  function onMove(e) {
    if (!cfg.enabled) return;
    var step = Math.max(8, stepDensity());
    if (lastPt) {
      var dx = e.clientX - lastPt.x, dy = e.clientY - lastPt.y;
      if (dx * dx + dy * dy < step * step) return;
    }
    lastPt = { x: e.clientX, y: e.clientY };
    spawn(e.clientX, e.clientY, performance.now());
    /* 立即同步画一帧：粒子生成瞬间就在鼠标下出现，不依赖 rAF 调度 */
    if (!running) { running = true; raf = requestAnimationFrame(frame); }
    frame(performance.now());
  }
  window.addEventListener('mousemove', onMove, { passive: true });
  document.addEventListener('mouseleave', function () { lastPt = null; });

  function save() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} }
  function setEnabled(v, silent) {
    cfg.enabled = !!v; if (!silent) save();
    if (cfg.enabled) wake(); else stop();
  }
  function setStrength(v) {
    cfg.strength = Math.max(0, Math.min(100, Math.round(+v || 0))); save();
  }

  /* 系统偏好"减少动态效果"且用户从未配置过时，默认关闭 */
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        && !localStorage.getItem(KEY)) cfg.enabled = false;
  } catch (e) { /* 忽略 */ }

  window.SV_TRAIL = {
    get: function () { return { enabled: cfg.enabled, strength: cfg.strength }; },
    setEnabled: setEnabled,
    setStrength: setStrength,
    save: save
  };
  if (cfg.enabled) wake();
})();
