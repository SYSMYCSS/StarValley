/* ── 数字时钟 · StarValley ─────────────────────────────
 * 全屏数字时钟：本地时间实时刷新、点击切换全屏（自习场景）。
 */
(function () {
  'use strict';
  var timeEl = document.getElementById('time');
  var dateEl = document.getElementById('date');
  var stage = document.getElementById('clockStage');

  var WEEK = ['日', '一', '二', '三', '四', '五', '六'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function tick() {
    var d = new Date();
    timeEl.innerHTML = pad(d.getHours()) + ':' + pad(d.getMinutes()) +
      '<span class="sec">:' + pad(d.getSeconds()) + '</span>';
    dateEl.textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日 · 星期' + WEEK[d.getDay()];
  }
  tick();
  setInterval(tick, 250);

  /* 星点背景（保持简洁，静态粒子不闪烁干扰） */
  (function stars() {
    var cv = document.getElementById('stars');
    var c = cv.getContext('2d');
    var W = 0, H = 0, dots = [];
    function resize() {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      dots = Array.from({ length: Math.min(90, Math.floor(W * H / 22000)) }, function () {
        return { x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .3,
          a: Math.random() * .5 + .25 };
      });
    }
    resize();
    window.addEventListener('resize', resize);
    (function loop(t) {
      c.clearRect(0, 0, W, H);
      for (var i = 0; i < dots.length; i++) {
        var s = dots[i];
        c.globalAlpha = s.a * (0.75 + 0.25 * Math.sin(t / 900 + i));
        c.fillStyle = '#FFE3A8';
        c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill();
      }
      c.globalAlpha = 1;
      requestAnimationFrame(loop);
    })(0);
  })();

  /* 全屏切换：点击页面进入/退出全屏（自习场景核心交互） */
  function isFull() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }
  function enterFull() {
    var el = document.documentElement;
    (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
  }
  function exitFull() {
    (document.exitFullscreen || document.webkitExitFullscreen || function () {}).call(document);
  }
  stage.addEventListener('click', function () {
    if (isFull()) exitFull(); else enterFull();
  });
  document.addEventListener('fullscreenchange', function () {
    document.body.classList.toggle('full', isFull());
  });
  document.addEventListener('webkitfullscreenchange', function () {
    document.body.classList.toggle('full', isFull());
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isFull()) { /* 浏览器默认退出 */ }
  });
})();
