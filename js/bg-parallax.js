/* ── StarValley 背景鼠标跟随视差引擎（全站共用） ─────────────
 * 用法：给背景层加 data-parallax（可配 data-parallax-scale 打底放大，
 *       保证平移不露边），再引入本脚本即可。
 * 设置：localStorage('sv-bgfx') = {enabled:bool, strength:px}
 *       window.SV_BGFX.setEnabled(v) / setStrength(v) / get()
 * 说明：幅度上限 60px；背景层需有足够富余（scale/inset），
 *       平移量不超过富余量，否则边缘会露出底色。
 */
(function () {
  'use strict';
  var KEY = 'sv-bgfx';
  var cfg = { enabled: true, strength: 24 };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var o = JSON.parse(raw);
      if (o && typeof o.enabled === 'boolean') cfg.enabled = o.enabled;
      if (o && typeof o.strength === 'number') {
        cfg.strength = Math.max(0, Math.min(40, o.strength));
      }
    }
  } catch (e) { /* 存储不可用时用默认值 */ }

  var els = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 }, raf = null;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} }
  function setEnabled(v, silent) { cfg.enabled = !!v; if (!silent) save(); wake(); }
  function setStrength(v) {
    cfg.strength = Math.max(0, Math.min(40, Math.round(+v || 0))); save();
  }

  function apply() {
    raf = null;
    cur.x += (tgt.x - cur.x) * 0.07;
    cur.y += (tgt.y - cur.y) * 0.07;
    var sx = cfg.enabled ? cur.x : 0;
    var sy = cfg.enabled ? cur.y : 0;
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var s = parseFloat(e.getAttribute('data-parallax-scale')) || 1;
      e.style.transform = 'translate3d(' + sx.toFixed(2) + 'px,' + sy.toFixed(2) + 'px,0) scale(' + s + ')';
    }
    if (Math.abs(cur.x - tgt.x) > 0.01 || Math.abs(cur.y - tgt.y) > 0.01) {
      raf = requestAnimationFrame(apply);
    }
  }
  function wake() { if (!raf) raf = requestAnimationFrame(apply); }

  window.addEventListener('mousemove', function (ev) {
    if (!cfg.enabled) return;
    tgt.x = ((ev.clientX / window.innerWidth) - 0.5) * 2 * cfg.strength;
    tgt.y = ((ev.clientY / window.innerHeight) - 0.5) * 2 * cfg.strength;
    wake();
  }, { passive: true });
  document.addEventListener('mouseleave', function () {
    tgt.x = 0; tgt.y = 0; wake();
  });

  window.SV_BGFX = {
    get: function () { return { enabled: cfg.enabled, strength: cfg.strength }; },
    setEnabled: setEnabled,
    setStrength: setStrength,
    save: save
  };
  /* 初始渲染：设置 scale 打底（translate 归零），富余立即生效 */
  apply();
})();
