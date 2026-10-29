/* StarValley · API 合集 逻辑 */
(function () {
  'use strict';
  const CATS = ['全部', '图片', '壁纸', '工具', '音乐', '开发', '其他'];
  const CAT_COLOR = {
    '图片': '#ff8fb3', '壁纸': '#5b8cff', '工具': '#b15aff',
    '音乐': '#2ecc71', '开发': '#f39c12', '其他': '#8e9bb3'
  };
  const state = { cat: '全部', kw: '' };

  // ---- 星空 ----
  (function stars() {
    const cv = document.getElementById('stars');
    const ctx = cv.getContext('2d');
    let W, H, dots = [];
    function resize() {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      dots = Array.from({ length: Math.min(90, Math.floor(W * H / 22000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.4 + .3,
        tw: Math.random() * 3 + 1, ph: Math.random() * 6.28
      }));
    }
    resize();
    window.addEventListener('resize', resize);
    (function loop(t) {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        const a = .35 + .5 * Math.abs(Math.sin(t / 1000 * d.tw + d.ph));
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,235,180,' + a.toFixed(3) + ')';
        ctx.arc(d.x, d.y, d.r, 0, 6.283);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    })(0);
  })();

  // ---- 统计 ----
  const data = window.SV_API_DATA || [];
  document.getElementById('statTotal').textContent = data.length;
  document.getElementById('statCat').textContent = new Set(data.map(d => d.category)).size;

  // ---- 分类栏 ----
  const catBar = document.getElementById('categoryBar');
  CATS.forEach(c => {
    const b = document.createElement('button');
    b.className = 'cat' + (c === '全部' ? ' active' : '');
    b.textContent = c === '全部' ? '全部 ' + data.length : c;
    b.addEventListener('click', () => { state.cat = c; render(); syncCats(); });
    catBar.appendChild(b);
  });
  function syncCats() {
    [...catBar.children].forEach(el => el.classList.toggle('active', el.textContent.replace(/\s*\d+$/, '') === state.cat));
  }

  // ---- 渲染 ----
  const grid = document.getElementById('apiGrid');
  const emptyEl = document.getElementById('empty');
  const ICONS = {
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  };
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function render() {
    const kw = state.kw.trim().toLowerCase();
    const list = data.filter(d => {
      if (state.cat !== '全部' && d.category !== state.cat) return false;
      if (!kw) return true;
      return (d.name + d.desc + d.url + d.category).toLowerCase().includes(kw);
    });
    grid.innerHTML = '';
    list.forEach((d, i) => {
      const color = CAT_COLOR[d.category] || '#8e9bb3';
      const card = document.createElement('article');
      card.className = 'card';
      card.style.animationDelay = Math.min(i * 40, 400) + 'ms';
      card.innerHTML =
        '<div class="card-head"><span class="cat-chip" style="color:' + color + ';border-color:' + color + '55;background:' + color + '14">' + esc(d.category) + '</span><h3>' + esc(d.name) + '</h3></div>' +
        '<p class="desc">' + esc(d.desc) + '</p>' +
        '<code class="url">' + esc(d.url) + '</code>' +
        '<div class="card-actions">' +
        '<button class="btn primary" data-copy><span>' + ICONS.copy + '</span>复制接口</button>' +
        '<button class="btn" data-open><span>' + ICONS.link + '</span>打开文档</button>' +
        '</div>';
      card.querySelector('[data-copy]').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(d.url);
        } catch (e) {
          const ta = document.createElement('textarea');
          ta.value = d.url; document.body.appendChild(ta); ta.select();
          document.execCommand('copy'); ta.remove();
        }
        const b = card.querySelector('[data-copy]');
        b.classList.add('copied');
        b.innerHTML = '<span>' + ICONS.check + '</span>已复制';
        setTimeout(() => { b.classList.remove('copied'); b.innerHTML = '<span>' + ICONS.copy + '</span>复制接口'; }, 1600);
      });
      card.querySelector('[data-open]').addEventListener('click', () => {
        if (d.docs) window.open(d.docs, '_blank', 'noopener,noreferrer');
      });
      grid.appendChild(card);
    });
    emptyEl.style.display = list.length ? 'none' : 'block';
  }

  // ---- 搜索 ----
  const input = document.getElementById('searchInput');
  const clear = document.getElementById('searchClear');
  input.addEventListener('input', () => {
    state.kw = input.value;
    clear.style.display = input.value ? 'block' : 'none';
    render();
  });
  clear.addEventListener('click', () => { input.value = ''; state.kw = ''; clear.style.display = 'none'; render(); });

  render();
})();
