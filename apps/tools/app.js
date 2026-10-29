/* StarValley · 工具箱 逻辑 */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const panel = $('panel');
  const tabs = $('tabs');
  const toolSearch = $('toolSearch');

  function bytesToBase64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function base64ToBytes(text) {
    const bin = atob(String(text).replace(/\s/g, ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function base64UrlToText(text) {
    let s = String(text).replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '');
    while (s.length % 4) s += '=';
    return new TextDecoder().decode(base64ToBytes(s));
  }

  const ICONS = {
    json: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    time: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    url: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    uuid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    stat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    radix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    color: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a10 10 0 1 1 10-10c0 1.66-1.34 3-3 3h-1.5a2 2 0 0 0-1.4 3.4c.3.3.4.7.4 1.1A1.5 1.5 0 0 1 15 21z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="16" cy="9" r="1"/></svg>',
    b64: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    hash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/></svg>',
    aes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16.5" r="1.2"/></svg>',
    morse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/></svg>',
    jwt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/></svg>',
    regex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v10"/><path d="M7.5 5.5l9 9"/><path d="M16.5 5.5l-9 9"/><circle cx="12" cy="18" r="2"/></svg>'
  };

  const GROUPS = [
    { title: '常用开发', items: [
      { id: 'json', name: 'JSON 工具', icon: ICONS.json },
      { id: 'ts', name: '时间戳转换', icon: ICONS.time },
      { id: 'url', name: 'URL 编解码', icon: ICONS.url },
      { id: 'uuid', name: 'UUID 生成', icon: ICONS.uuid },
      { id: 'stat', name: '文本统计', icon: ICONS.stat },
      { id: 'radix', name: '进制转换', icon: ICONS.radix },
      { id: 'color', name: '颜色转换', icon: ICONS.color },
      { id: 'regex', name: '正则测试', icon: ICONS.regex }
    ]},
    { title: '编码 / 安全', items: [
      { id: 'b64', name: 'Base64 编解码', icon: ICONS.b64 },
      { id: 'jwt', name: 'JWT 解析', icon: ICONS.jwt },
      { id: 'hash', name: '哈希 (MD5/SHA)', icon: ICONS.hash },
      { id: 'aes', name: 'AES 加解密', icon: ICONS.aes },
      { id: 'morse', name: '摩斯电码', icon: ICONS.morse }
    ]}
  ];

  let active = 'json';

  // 星空
  (function stars() {
    const cv = $('stars');
    const c2 = cv.getContext('2d');
    let W, H, dots = [];
    function resize() {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      dots = Array.from({ length: Math.min(90, Math.floor(W * H / 22000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.4 + .3, tw: Math.random() * 3 + 1, ph: Math.random() * 6.28
      }));
    }
    resize();
    window.addEventListener('resize', resize);
    (function loop(t) {
      c2.clearRect(0, 0, W, H);
      for (const d of dots) {
        const a = .35 + .5 * Math.abs(Math.sin(t / 1000 * d.tw + d.ph));
        c2.beginPath(); c2.fillStyle = 'rgba(255,235,180,' + a.toFixed(3) + ')';
        c2.arc(d.x, d.y, d.r, 0, 6.283); c2.fill();
      }
      requestAnimationFrame(loop);
    })(0);
  })();

  // 通用 UI 助手
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
    return Promise.resolve();
  }
  function bindCopy(btn, getText) {
    if (!btn) return;
    if (btn.tagName !== 'BUTTON') {
      btn.setAttribute('role', 'button');
      btn.tabIndex = 0;
    }
    const doCopy = async () => {
      const old = btn.textContent;
      try {
        await copyText(getText());
        btn.textContent = '已复制';
      } catch (e) {
        btn.textContent = '复制失败';
      }
      setTimeout(() => { btn.textContent = old; }, 1300);
    };
    btn.addEventListener('click', doCopy);
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        doCopy();
      }
    });
  }
  function outBox(text, monoLarge) {
    return '<div class="result' + (monoLarge ? ' mono-large' : '') + '">' + esc(text) + '</div>';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function fieldLabel(t) { return '<label class="field-label">' + t + '</label>'; }

  // ============ 各工具 ============
  const TOOLS = {};

  // --- JSON ---
  TOOLS.json = function () {
    panel.innerHTML =
      '<h2>JSON 工具</h2><p class="pdesc">格式化、压缩、校验 JSON 数据。</p>' +
      '<div class="field">' + fieldLabel('JSON 输入') + '<textarea id="jsonIn" rows="9" placeholder="{\n  &quot;name&quot;: &quot;StarValley&quot;\n}"></textarea></div>' +
      '<div class="row">' +
      '<button class="btn primary" id="jsonFmt">格式化</button>' +
      '<button class="btn" id="jsonMin">压缩</button>' +
      '<button class="btn ghost" id="jsonClear">清空</button>' +
      '</div>' +
      '<div class="output-label"><span class="lbl">输出</span><span class="copy" id="jsonCopy">复制</span></div>' +
      '<div class="result" id="jsonOut" style="min-height:120px">等待输入…</div>' +
      '<div class="error-box" id="jsonErr"></div>';
    const inp = $('jsonIn'), out = $('jsonOut'), err = $('jsonErr');
    function run(space) {
      try {
        const val = JSON.parse(inp.value);
        out.textContent = space == null ? JSON.stringify(val) : JSON.stringify(val, null, space);
        out.style.color = '';
        err.textContent = '';
      } catch (e) {
        out.textContent = '';
        err.textContent = '解析失败：' + e.message;
      }
    }
    $('jsonFmt').addEventListener('click', () => run(2));
    $('jsonMin').addEventListener('click', () => run(null));
    $('jsonClear').addEventListener('click', () => { inp.value = ''; out.textContent = '等待输入…'; err.textContent = ''; });
    bindCopy($('jsonCopy'), () => out.textContent);
  };

  // --- 时间戳 ---
  TOOLS.ts = function () {
    panel.innerHTML =
      '<h2>时间戳转换</h2><p class="pdesc">Unix 时间戳与日期互转。支持秒（10 位）与毫秒（13 位）。</p>' +
      '<div class="field">' + fieldLabel('时间戳 → 日期') + '<input type="text" id="tsIn" placeholder="例如 1730000000 或 1730000000000"></div>' +
      '<div class="row"><button class="btn primary" id="ts2d">转换</button><button class="btn ghost" id="tsNowMs">填入当前毫秒</button><button class="btn ghost" id="tsNowS">填入当前秒</button></div>' +
      '<div class="output-label"><span class="lbl">结果</span><span class="copy" id="tsCopy">复制</span></div>' +
      '<div class="result" id="tsOut"></div>' +
      '<div class="field" style="margin-top:22px">' + fieldLabel('日期 → 时间戳') + '<input type="text" id="tsDate" placeholder="例如 2026-10-20 14:30:00"></div>' +
      '<div class="row"><button class="btn primary" id="d2ts">转换</button></div>' +
      '<div class="output-label"><span class="lbl">结果</span><span class="copy" id="tsCopy2">复制</span></div>' +
      '<div class="result" id="tsOut2"></div>' +
      '<p class="inline-hint" id="tsNow"></p>';
    function paintNow() {
      const now = Date.now();
      $('tsNow').textContent = '当前：' + now + '（毫秒）· ' + Math.floor(now / 1000) + '（秒）';
    }
    paintNow();
    $('ts2d').addEventListener('click', () => {
      const v = $('tsIn').value.trim();
      const out = $('tsOut');
      if (!v) { out.textContent = ''; return; }
      const n = Number(v);
      if (!Number.isFinite(n)) { out.textContent = '无效的时间戳'; return; }
      const d = new Date(n < 1e11 ? n * 1000 : n);
      if (isNaN(d.getTime())) { out.textContent = '超出可表示范围'; return; }
      out.textContent = '本地：' + d.toLocaleString('zh-CN', { hour12: false }) + '\n' +
        'UTC：' + d.toISOString() + '\n' +
        '秒：' + Math.floor(d.getTime() / 1000) + '\n' +
        '毫秒：' + d.getTime();
    });
    $('d2ts').addEventListener('click', () => {
      const v = $('tsDate').value.trim();
      const out = $('tsOut2');
      if (!v) { out.textContent = ''; return; }
      let ms = Date.parse(v);
      if (isNaN(ms)) {
        const m = v.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/);
        if (m) ms = new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime();
      }
      if (isNaN(ms)) { out.textContent = '无法解析日期'; return; }
      const d = new Date(ms);
      out.textContent = '毫秒：' + ms + '\n秒：' + Math.floor(ms / 1000) + '\n' +
        '本地：' + d.toLocaleString('zh-CN', { hour12: false }) + '\n' +
        'ISO：' + d.toISOString();
    });
    $('tsNowMs').addEventListener('click', () => {
      $('tsIn').value = Date.now();
      paintNow();
      $('ts2d').click();
    });
    $('tsNowS').addEventListener('click', () => {
      $('tsIn').value = Math.floor(Date.now() / 1000);
      paintNow();
      $('ts2d').click();
    });
    bindCopy($('tsCopy'), () => $('tsOut').textContent);
    bindCopy($('tsCopy2'), () => $('tsOut2').textContent);
  };

  // --- URL ---
  TOOLS.url = function () {
    panel.innerHTML =
      '<h2>URL 编解码</h2><p class="pdesc">对 URL 参数或任意文本进行 encode / decode，并解析 URL 结构。</p>' +
      '<div class="field">' + fieldLabel('输入') + '<textarea id="urlIn" rows="5" placeholder="https://example.com/?name=星谷&page=1"></textarea></div>' +
      '<div class="row">' +
      '<button class="btn primary" id="urlEnc">URL 编码</button>' +
      '<button class="btn" id="urlDec">URL 解码</button>' +
      '<button class="btn" id="uriEnc">组件编码</button>' +
      '<button class="btn" id="uriDec">组件解码</button>' +
      '<button class="btn" id="urlParse">解析 URL</button>' +
      '</div>' +
      '<div class="output-label"><span class="lbl">输出</span><span class="copy" id="urlCopy">复制</span></div>' +
      '<div class="result" id="urlOut"></div>' +
      '<div class="output-label"><span class="lbl">URL 结构</span><span class="copy" id="urlPartsCopy">复制</span></div>' +
      '<div class="result" id="urlParts"></div>';
    const inp = $('urlIn'), out = $('urlOut');
    function run(fn) {
      try { out.textContent = fn(inp.value); } catch (e) { out.textContent = '错误：' + e.message; }
    }
    $('urlEnc').addEventListener('click', () => run(encodeURI));
    $('urlDec').addEventListener('click', () => run(decodeURI));
    $('uriEnc').addEventListener('click', () => run(encodeURIComponent));
    $('uriDec').addEventListener('click', () => run(decodeURIComponent));
    $('urlParse').addEventListener('click', () => {
      const parts = $('urlParts');
      const v = inp.value.trim();
      if (!v) { parts.textContent = ''; return; }
      try {
        const u = new URL(v);
        const lines = [
          '协议：' + u.protocol,
          '主机：' + u.host,
          '路径：' + u.pathname,
          '查询：' + (u.search || '(无)'),
          '锚点：' + (u.hash || '(无)'),
          '参数：'
        ];
        const params = [...u.searchParams];
        if (params.length) {
          for (const [k, val] of params) lines.push('  ' + k + ' = ' + val);
        } else {
          lines.push('  (无)');
        }
        parts.textContent = lines.join('\n');
      } catch (e) {
        parts.textContent = '无法解析：' + e.message;
      }
    });
    bindCopy($('urlCopy'), () => out.textContent);
    bindCopy($('urlPartsCopy'), () => $('urlParts').textContent);
  };

  // --- UUID ---
  TOOLS.uuid = function () {
    function gen(ver) {
      const b = crypto.getRandomValues(new Uint8Array(16));
      if (ver === 4) {
        b[6] = (b[6] & 0x0f) | 0x40;
        b[8] = (b[8] & 0x3f) | 0x80;
      } else {
        /* RFC 4122 v1：60 位时间戳（100ns，自 1582-10-15）+ 随机 clock_seq / node。
         * node 使用随机值并置多播位，避免暴露真实 MAC 地址。 */
        const uuidEpoch = 122192928000000000n;
        const ts = BigInt(Date.now()) * 10000n + uuidEpoch;
        const timeLow = Number(ts & 0xffffffffn);
        const timeMid = Number((ts >> 32n) & 0xffffn);
        const timeHi = Number((ts >> 48n) & 0x0fffn);
        b[0] = (timeLow >>> 24) & 0xff;
        b[1] = (timeLow >>> 16) & 0xff;
        b[2] = (timeLow >>> 8) & 0xff;
        b[3] = timeLow & 0xff;
        b[4] = (timeMid >>> 8) & 0xff;
        b[5] = timeMid & 0xff;
        b[6] = ((timeHi >>> 8) & 0x0f) | 0x10;
        b[7] = timeHi & 0xff;
        b[8] = (b[8] & 0x3f) | 0x80;
        b[10] |= 0x01;
      }
      const h = Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
      return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
    }
    panel.innerHTML =
      '<h2>UUID 生成器</h2><p class="pdesc">生成 v4 随机 / v1 时间型 UUID（纯本地）。</p>' +
      '<div class="row">' +
      '<button class="btn primary" id="uuid4">生成 v4 × 5</button>' +
      '<button class="btn" id="uuid1">生成 v1 × 5</button>' +
      '</div>' +
      '<div class="output-label"><span class="lbl">结果</span><span class="copy" id="uuidCopyAll">复制全部</span></div>' +
      '<div class="uuid-list" id="uuidList"></div>';
    function renderUuids(list) {
      $('uuidList').innerHTML = list.map(u =>
        '<div class="uuid-row"><span>' + u + '</span><button data-u="' + u + '">复制</button></div>').join('');
      $('uuidList').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        copyText(b.getAttribute('data-u'));
        const old = b.textContent; b.textContent = '✓'; setTimeout(() => b.textContent = old, 1000);
      }));
    }
    $('uuid4').addEventListener('click', () => renderUuids(Array.from({ length: 5 }, () => gen(4))));
    $('uuid1').addEventListener('click', () => renderUuids(Array.from({ length: 5 }, () => gen(1))));
    bindCopy($('uuidCopyAll'), () => Array.from($('uuidList').querySelectorAll('span')).map(s => s.textContent).join('\n'));
  };

  // --- 文本统计 ---
  TOOLS.stat = function () {
    panel.innerHTML =
      '<h2>文本统计</h2><p class="pdesc">统计字符、字数、行数、字节与读取时长。</p>' +
      '<div class="field">' + fieldLabel('文本') + '<textarea id="statIn" rows="10" placeholder="粘贴文本…"></textarea></div>' +
      '<div class="output-label"><span class="lbl">统计结果</span></div>' +
      '<div class="result" id="statOut"></div>';
    const inp = $('statIn'), out = $('statOut');
    function calc() {
      const t = inp.value;
      const bytes = new TextEncoder().encode(t).length;
      const cjk = (t.match(/[\u4e00-\u9fa5]/g) || []).length;
      const words = (t.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9_]+/g) || []).length;
      const chars = Array.from(t).length;
      const charsNoSpace = Array.from(t.replace(/\s/g, '')).length;
      out.textContent =
        '字符数（含空格）：' + chars + '\n' +
        '字符数（不含空格）：' + charsNoSpace + '\n' +
        '汉字数：' + cjk + '\n' +
        '词数（中英混合）：' + words + '\n' +
        '行数：' + (t ? t.split(/\r?\n/).length : 0) + '\n' +
        '字节数（UTF-8）：' + bytes + '\n' +
        '预估阅读时长：' + Math.max(1, Math.round(words / 300 * 60)) + ' 秒';
    }
    inp.addEventListener('input', calc);
    calc();
  };

  // --- 进制转换 ---
  TOOLS.radix = function () {
    panel.innerHTML =
      '<h2>进制转换</h2><p class="pdesc">二进制 / 八进制 / 十进制 / 十六进制互转。</p>' +
      '<div class="field">' + fieldLabel('数值') + '<input type="text" id="radixIn" placeholder="例如 FF 或 255"></div>' +
      '<div class="field">' + fieldLabel('输入进制') +
      '<select id="radixFrom"><option value="2">二进制 (2)</option><option value="8">八进制 (8)</option><option value="10" selected>十进制 (10)</option><option value="16">十六进制 (16)</option></select></div>' +
      '<div class="row"><button class="btn primary" id="radixGo">转换</button></div>' +
      '<div class="output-label"><span class="lbl">结果</span><span class="copy" id="radixCopy">复制</span></div>' +
      '<div class="result" id="radixOut"></div>';
    $('radixGo').addEventListener('click', () => {
      const v = $('radixIn').value.trim();
      const from = parseInt($('radixFrom').value, 10);
      const out = $('radixOut');
      if (!v) { out.textContent = ''; return; }
      const n = parseInt(v, from);
      if (isNaN(n)) { out.textContent = '无法解析该进制的数值'; return; }
      const u = n >>> 0;
      out.textContent = '二进制：' + n.toString(2) + '\n' +
        '八进制：' + n.toString(8) + '\n' +
        '十进制：' + n + '\n' +
        '十六进制：' + n.toString(16).toUpperCase() + '\n' +
        '无符号 32 位：0x' + u.toString(16).toUpperCase().padStart(8, '0');
    });
    bindCopy($('radixCopy'), () => $('radixOut').textContent);
  };

  // --- 正则测试 ---
  TOOLS.regex = function () {
    panel.innerHTML =
      '<h2>正则测试</h2><p class="pdesc">在本地测试正则匹配，查看匹配数量、位置与捕获分组。</p>' +
      '<div class="field-grid">' +
      '<div class="field">' + fieldLabel('正则表达式') + '<input type="text" id="rePattern" placeholder="例如 \\b\\w+@\\w+\\.\\w+\\b" spellcheck="false"></div>' +
      '<div class="field">' + fieldLabel('标志') + '<input type="text" id="reFlags" value="g" maxlength="10" spellcheck="false"></div>' +
      '</div>' +
      '<div class="field">' + fieldLabel('测试文本') + '<textarea id="reText" rows="7" placeholder="粘贴要匹配的文本…"></textarea></div>' +
      '<div class="row"><button class="btn primary" id="reGo">测试</button><button class="btn ghost" id="reClear">清空</button></div>' +
      '<div class="output-label"><span class="lbl">匹配结果</span><span class="copy" id="reCopy">复制</span></div>' +
      '<div class="result" id="reOut"></div>' +
      '<div class="error-box" id="reErr"></div>';
    const out = $('reOut'), err = $('reErr');
    $('reGo').addEventListener('click', () => {
      const pattern = $('rePattern').value;
      const rawFlags = $('reFlags').value.trim();
      out.textContent = '';
      err.textContent = '';
      if (!pattern) { err.textContent = '请输入正则表达式'; return; }
      let re;
      try {
        re = new RegExp(pattern, rawFlags.includes('g') ? rawFlags : rawFlags + 'g');
      } catch (e) {
        err.textContent = '正则无效：' + e.message;
        return;
      }
      const text = $('reText').value;
      try {
        const matches = [...text.matchAll(re)];
        if (!matches.length) { out.textContent = '没有匹配到内容'; return; }
        const lines = ['共 ' + matches.length + ' 处匹配'];
        matches.slice(0, 200).forEach((m, i) => {
          lines.push((i + 1) + '. "' + m[0] + '"  @ ' + m.index);
          if (m.length > 1) {
            const groups = m.slice(1).map((g, j) => '$' + (j + 1) + '=' + (g === undefined ? '(未参与)' : g));
            lines.push('   分组：' + groups.join(' | '));
          }
        });
        if (matches.length > 200) lines.push('… 仅显示前 200 处');
        out.textContent = lines.join('\n');
      } catch (e) {
        err.textContent = '匹配失败：' + e.message;
      }
    });
    $('reClear').addEventListener('click', () => {
      $('rePattern').value = '';
      $('reText').value = '';
      $('reFlags').value = 'g';
      out.textContent = '';
      err.textContent = '';
    });
    bindCopy($('reCopy'), () => out.textContent);
  };

  // --- 颜色转换 ---
  TOOLS.color = function () {
    function hexToRgb(h) {
      h = h.replace('#', '');
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      const n = parseInt(h, 16);
      if (isNaN(n) || h.length !== 6) return null;
      return { r: n >> 16 & 255, g: n >> 8 & 255, b: n & 255 };
    }
    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h = 0, s = 0;
      const l = (max + min) / 2;
      if (max !== min) {
        const d = max - min;
        s = l > .5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
      }
      return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
    }
    panel.innerHTML =
      '<h2>颜色转换</h2><p class="pdesc">Hex / RGB / HSL 互转。</p>' +
      '<div class="field">' + fieldLabel('颜色') + '<input type="text" id="colorIn" placeholder="#ffd76b 或 rgb(255,215,107) 或 hsl(45,100%,71%)"></div>' +
      '<div class="row"><button class="btn primary" id="colorGo">转换</button></div>' +
      '<div class="output-label"><span class="lbl">结果</span><span class="copy" id="colorCopy">复制</span></div>' +
      '<div class="result" id="colorOut"></div>' +
      '<div class="row" style="margin-top:14px"><input type="color" id="colorPick" value="#ffd76b" style="width:46px;height:36px;padding:3px;border:1px solid var(--line2);border-radius:9px;background:none"><button class="btn ghost" id="colorUse">使用取色器</button></div>';
    $('colorGo').addEventListener('click', () => {
      const v = $('colorIn').value.trim();
      const out = $('colorOut');
      let r, g, b;
      if (v.startsWith('#')) {
        const c = hexToRgb(v);
        if (!c) { out.textContent = '无效 Hex 颜色'; return; }
        r = c.r; g = c.g; b = c.b;
      } else {
        const m = v.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
        const mh = v.match(/hsl\(\s*(\d+)[°]?\s*,\s*(\d+)%\s*,\s*(\d+)%\s*\)/i);
        if (m) { r = +m[1]; g = +m[2]; b = +m[3]; }
        else if (mh) {
          const h = +mh[1] / 360, s = +mh[2] / 100, l = +mh[3] / 100;
          const hue2rgb = (p, q, t) => {
            if (t < 0) t += 1; if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
          };
          const q = l < .5 ? l * (1 + s) : l + s - l * s;
          const p = 2 * l - q;
          r = Math.round(hue2rgb(p, q, h + 1 / 3) * 255);
          g = Math.round(hue2rgb(p, q, h) * 255);
          b = Math.round(hue2rgb(p, q, h - 1 / 3) * 255);
        } else { out.textContent = '无法解析颜色，支持 #hex、rgb()、hsl()'; return; }
      }
      if (r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) { out.textContent = 'RGB 超出范围 (0-255)'; return; }
      const hsl = rgbToHsl(r, g, b);
      const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
      out.innerHTML = 'Hex：<b style="color:' + hex + '">' + hex + '</b>\n' +
        'RGB：rgb(' + r + ', ' + g + ', ' + b + ')\n' +
        'HSL：hsl(' + hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%)';
    });
    $('colorUse').addEventListener('click', () => {
      $('colorIn').value = $('colorPick').value;
      $('colorGo').click();
    });
    bindCopy($('colorCopy'), () => $('colorOut').textContent.replace(/<[^>]*>/g, ''));
  };

  // --- Base64 ---
  TOOLS.b64 = function () {
    panel.innerHTML =
      '<h2>Base64 编解码</h2><p class="pdesc">UTF-8 文本与 Base64 互转，支持 Unicode 中文与 URL-safe 变体。</p>' +
      '<div class="field">' + fieldLabel('输入') + '<textarea id="b64In" rows="5" placeholder="要编码的文本或要解码的 Base64 串"></textarea></div>' +
      '<div class="row">' +
      '<button class="btn primary" id="b64Enc">编码</button>' +
      '<button class="btn" id="b64EncUrl">URL-safe 编码</button>' +
      '<button class="btn" id="b64Dec">解码</button>' +
      '</div>' +
      '<div class="output-label"><span class="lbl">输出</span><span class="copy" id="b64Copy">复制</span></div>' +
      '<div class="result" id="b64Out"></div>' +
      '<div class="error-box" id="b64Err"></div>';
    const inp = $('b64In'), out = $('b64Out'), err = $('b64Err');
    function run(mode, urlSafe) {
      try {
        const v = inp.value;
        if (!v) { out.textContent = ''; err.textContent = ''; return; }
        if (mode === 'enc') {
          let b = bytesToBase64(new TextEncoder().encode(v));
          if (urlSafe) b = b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
          out.textContent = b;
        } else {
          out.textContent = base64UrlToText(v);
        }
        err.textContent = '';
      } catch (e) { err.textContent = '失败：' + e.message; out.textContent = ''; }
    }
    $('b64Enc').addEventListener('click', () => run('enc', false));
    $('b64EncUrl').addEventListener('click', () => run('enc', true));
    $('b64Dec').addEventListener('click', () => run('dec', false));
    bindCopy($('b64Copy'), () => out.textContent);
  };

  // --- JWT ---
  TOOLS.jwt = function () {
    panel.innerHTML =
      '<h2>JWT 解析</h2><p class="pdesc">本地解码 JWT 的 Header 与 Payload，并检查过期时间。不验证签名，仅用于调试。</p>' +
      '<div class="note-box">不要粘贴生产环境 token。JWT 只是 Base64URL 编码，任何拿到它的人都能读取其中的内容。</div>' +
      '<div class="field">' + fieldLabel('JWT') + '<textarea id="jwtIn" rows="5" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.signature"></textarea></div>' +
      '<div class="row"><button class="btn primary" id="jwtGo">解析</button><button class="btn ghost" id="jwtClear">清空</button></div>' +
      '<div class="stack">' +
      '<div><div class="output-label"><span class="lbl">Header</span><span class="copy" id="jwtCopyHeader">复制</span></div><div class="result" id="jwtHeader">—</div></div>' +
      '<div><div class="output-label"><span class="lbl">Payload</span><span class="copy" id="jwtCopyPayload">复制</span></div><div class="result" id="jwtPayload">—</div></div>' +
      '</div>' +
      '<div class="status-line" id="jwtStatus"></div>' +
      '<div class="error-box" id="jwtErr"></div>';
    const inp = $('jwtIn'), headerEl = $('jwtHeader'), payloadEl = $('jwtPayload');
    const statusEl = $('jwtStatus'), errEl = $('jwtErr');
    function decode(part) {
      return JSON.parse(base64UrlToText(part));
    }
    $('jwtGo').addEventListener('click', () => {
      const token = inp.value.trim().replace(/^Bearer\s+/i, '');
      headerEl.textContent = '—';
      payloadEl.textContent = '—';
      statusEl.textContent = '';
      statusEl.className = 'status-line';
      errEl.textContent = '';
      if (!token) return;
      const parts = token.split('.');
      if (parts.length !== 3) {
        errEl.textContent = 'JWT 格式不正确：应为 header.payload.signature 三段';
        return;
      }
      try {
        const header = decode(parts[0]);
        const payload = decode(parts[1]);
        headerEl.textContent = JSON.stringify(header, null, 2);
        payloadEl.textContent = JSON.stringify(payload, null, 2);
        const now = Math.floor(Date.now() / 1000);
        let status = '签名未验证 · 仅本地解码';
        statusEl.className = 'status-line warn';
        if (typeof payload.exp === 'number') {
          const expText = new Date(payload.exp * 1000).toLocaleString('zh-CN', { hour12: false });
          if (now >= payload.exp) {
            status = '已过期 · 到期时间 ' + expText;
            statusEl.className = 'status-line bad';
          } else {
            status = '仍在有效期内 · 到期时间 ' + expText;
            statusEl.className = 'status-line ok';
          }
        }
        if (typeof payload.iat === 'number') {
          status += ' · 签发于 ' + new Date(payload.iat * 1000).toLocaleString('zh-CN', { hour12: false });
        }
        statusEl.textContent = status;
      } catch (e) {
        errEl.textContent = '解析失败：' + e.message;
      }
    });
    $('jwtClear').addEventListener('click', () => {
      inp.value = '';
      headerEl.textContent = '—';
      payloadEl.textContent = '—';
      statusEl.textContent = '';
      statusEl.className = 'status-line';
      errEl.textContent = '';
    });
    bindCopy($('jwtCopyHeader'), () => headerEl.textContent);
    bindCopy($('jwtCopyPayload'), () => payloadEl.textContent);
  };

  // --- 哈希 ---
  TOOLS.hash = function () {
    panel.innerHTML =
      '<h2>哈希计算</h2><p class="pdesc">MD5 / SHA-1 / SHA-256 / SHA-512 单向哈希（不可逆）。MD5 与 SHA-1 已不适合安全用途，仅建议用于校验。</p>' +
      '<div class="field">' + fieldLabel('输入') + '<textarea id="hashIn" rows="4" placeholder="要计算哈希的文本"></textarea></div>' +
      '<div class="row"><button class="btn primary" id="hashGo">计算全部</button></div>' +
      '<div class="output-label"><span class="lbl">结果</span><span class="copy" id="hashCopy">复制</span></div>' +
      '<div class="result" id="hashOut"></div>';
    async function go() {
      const v = $('hashIn').value;
      const out = $('hashOut');
      if (!v) { out.textContent = ''; return; }
      const enc = new TextEncoder();
      const buf = enc.encode(v);
      const h = async (algo) => {
        const d = await crypto.subtle.digest(algo, buf);
        return Array.from(new Uint8Array(d)).map(b => b.toString(16).padStart(2, '0')).join('');
      };
      let md5 = window.SV_MD5 ? window.SV_MD5(v) : '(MD5 库未加载)';
      let lines = 'MD5：' + md5;
      try {
        lines += '\nSHA-1：' + await h('SHA-1');
        lines += '\nSHA-256：' + await h('SHA-256');
        lines += '\nSHA-512：' + await h('SHA-512');
      } catch (e) { lines += '\n(SHA 计算失败: ' + e.message + ')'; }
      out.textContent = lines;
    }
    $('hashGo').addEventListener('click', go);
    bindCopy($('hashCopy'), () => $('hashOut').textContent);
  };

  // --- AES ---
  TOOLS.aes = function () {
    panel.innerHTML =
      '<h2>AES 加解密</h2><p class="pdesc">AES-GCM 对称加密，使用浏览器原生 Web Crypto，密钥 16/24/32 字节。加密结果含随机 IV，格式：iv + ciphertext（Base64）。</p>' +
      '<div class="field">' + fieldLabel('明文 / 密文') + '<textarea id="aesIn" rows="4" placeholder="要加密的明文，或要解密的 Base64 密文"></textarea></div>' +
      '<div class="field">' + fieldLabel('密钥（16/24/32 字节）') + '<input type="text" id="aesKey" placeholder="StarValley2026!!（16 字节）"></div>' +
      '<div class="row">' +
      '<button class="btn primary" id="aesEnc">加密</button>' +
      '<button class="btn" id="aesDec">解密</button>' +
      '<button class="btn ghost" id="aesKeyGen">随机 32 字节密钥</button>' +
      '</div>' +
      '<div class="output-label"><span class="lbl">输出</span><span class="copy" id="aesCopy">复制</span></div>' +
      '<div class="result" id="aesOut"></div>' +
      '<div class="error-box" id="aesErr"></div>';
    const inp = $('aesIn'), out = $('aesOut'), err = $('aesErr');
    async function getKey() {
      const k = $('aesKey').value;
      const enc = new TextEncoder().encode(k);
      if (enc.length !== 16 && enc.length !== 24 && enc.length !== 32) {
        throw new Error('密钥长度必须为 16/24/32 字节（当前 ' + enc.length + ' 字节）');
      }
      return crypto.subtle.importKey('raw', enc, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    }
    $('aesEnc').addEventListener('click', async () => {
      try {
        const v = inp.value;
        if (!v) return;
        const key = await getKey();
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(v));
        out.textContent = bytesToBase64(iv) + '.' + bytesToBase64(new Uint8Array(ct));
        err.textContent = '';
      } catch (e) { err.textContent = '加密失败：' + e.message; }
    });
    $('aesDec').addEventListener('click', async () => {
      try {
        const v = inp.value.trim();
        if (!v) return;
        const key = await getKey();
        const [ivb64, ctb64] = v.split('.');
        if (!ivb64 || !ctb64) throw new Error('密文格式应为 iv.ciphertext（使用本页加密生成）');
        const iv = base64ToBytes(ivb64);
        const ct = base64ToBytes(ctb64);
        const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
        out.textContent = new TextDecoder().decode(pt);
        err.textContent = '';
      } catch (e) { err.textContent = '解密失败：' + (e.name === 'OperationError' ? '密钥错误或密文被篡改' : e.message); }
    });
    $('aesKeyGen').addEventListener('click', () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      $('aesKey').value = Array.from(bytes, b => chars[b % chars.length]).join('');
    });
    bindCopy($('aesCopy'), () => out.textContent);
  };

  // --- 摩斯 ---
  TOOLS.morse = function () {
    const MAP = {
      A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....',
      I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.',
      Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
      Y: '-.--', Z: '--..',
      '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
      '6': '-....', '7': '--...', '8': '---..', '9': '----.',
      '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.',
      '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
      '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.'
    };
    const REV = Object.fromEntries(Object.entries(MAP).map(([k, v]) => [v, k]));
    panel.innerHTML =
      '<h2>摩斯电码</h2><p class="pdesc">文本 ↔ 摩斯电码互转。字间用空格分隔，词间用 / 分隔。</p>' +
      '<div class="field">' + fieldLabel('输入') + '<textarea id="morseIn" rows="5" placeholder="SOS 或 ... --- ..."></textarea></div>' +
      '<div class="row">' +
      '<button class="btn primary" id="morseEnc">文本 → 摩斯</button>' +
      '<button class="btn" id="morseDec">摩斯 → 文本</button>' +
      '</div>' +
      '<div class="output-label"><span class="lbl">输出</span><span class="copy" id="morseCopy">复制</span></div>' +
      '<div class="result mono-large" id="morseOut"></div>' +
      '<div class="error-box" id="morseErr"></div>';
    const inp = $('morseIn'), out = $('morseOut'), err = $('morseErr');
    $('morseEnc').addEventListener('click', () => {
      const v = inp.value.trim().toUpperCase();
      if (!v) { out.textContent = ''; err.textContent = ''; return; }
      const words = v.split(/\s+/);
      try {
        out.textContent = words.map(w =>
          w.split('').map(ch => {
            if (!MAP[ch]) throw new Error('无法编码字符「' + ch + '」');
            return MAP[ch];
          }).join(' ')
        ).join(' / ');
        err.textContent = '';
      } catch (e) { err.textContent = e.message; }
    });
    $('morseDec').addEventListener('click', () => {
      const v = inp.value.trim();
      if (!v) { out.textContent = ''; err.textContent = ''; return; }
      const words = v.split('/');
      try {
        out.textContent = words.map(w =>
          w.trim().split(/\s+/).map(c => {
            if (!REV[c]) throw new Error('无法解码码字「' + c + '」');
            return REV[c];
          }).join('')
        ).join(' ');
        err.textContent = '';
      } catch (e) { err.textContent = e.message; }
    });
    bindCopy($('morseCopy'), () => out.textContent);
  };

  // ============ 导航 ============
  function hasTool(id) {
    return Object.prototype.hasOwnProperty.call(TOOLS, id);
  }

  function toolName(id) {
    for (const g of GROUPS) {
      const item = g.items.find(it => it.id === id);
      if (item) return item.name;
    }
    return '工具箱';
  }

  function renderTabs() {
    const q = toolSearch ? toolSearch.value.trim().toLowerCase() : '';
    tabs.innerHTML = '';
    let shown = 0;
    GROUPS.forEach(g => {
      const items = g.items.filter(it =>
        !q || (it.name + ' ' + it.id + ' ' + g.title).toLowerCase().includes(q)
      );
      if (!items.length) return;
      const t = document.createElement('div');
      t.className = 'tab-group-title';
      t.textContent = g.title;
      tabs.appendChild(t);
      items.forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tab' + (it.id === active ? ' active' : '');
        b.id = 'tab-' + it.id;
        b.dataset.id = it.id;
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', String(it.id === active));
        b.setAttribute('aria-controls', 'panel');
        b.tabIndex = it.id === active ? 0 : -1;
        b.innerHTML = it.icon + '<span>' + it.name + '</span>';
        b.addEventListener('click', () => activate(it.id, true));
        b.addEventListener('keydown', onTabKeydown);
        tabs.appendChild(b);
        shown++;
      });
    });
    if (!shown) {
      const empty = document.createElement('div');
      empty.className = 'tab-empty';
      empty.textContent = '没有匹配的工具';
      tabs.appendChild(empty);
    }
  }

  function onTabKeydown(e) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const list = [...tabs.querySelectorAll('.tab')];
    const idx = list.indexOf(e.currentTarget);
    if (idx < 0 || !list.length) return;
    let next = idx;
    if (e.key === 'ArrowDown') next = (idx + 1) % list.length;
    if (e.key === 'ArrowUp') next = (idx - 1 + list.length) % list.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = list.length - 1;
    const id = list[next].dataset.id;
    activate(id, true);
    const focusTab = document.getElementById('tab-' + id);
    if (focusTab) focusTab.focus();
  }

  function toolFromHash() {
    try {
      const id = decodeURIComponent((location.hash || '').replace(/^#/, ''));
      return hasTool(id) ? id : null;
    } catch (e) {
      return null;
    }
  }

  function activate(id, push) {
    if (!hasTool(id)) return;
    const changed = id !== active;
    active = id;
    document.title = toolName(id) + ' · 工具箱 · StarValley';
    if (toolSearch && toolSearch.value) toolSearch.value = '';
    try { localStorage.setItem('sv-tool', id); } catch (e) {}
    const url = '#' + encodeURIComponent(id);
    try {
      if (push && changed) history.pushState({ tool: id }, '', url);
      else history.replaceState({ tool: id }, '', url);
    } catch (e) {
      try { location.hash = url; } catch (e2) {}
    }
    renderTabs();
    const tabEl = document.getElementById('tab-' + id);
    if (tabEl) panel.setAttribute('aria-labelledby', tabEl.id);
    else panel.removeAttribute('aria-labelledby');
    TOOLS[id]();
    if (push && window.matchMedia('(max-width: 760px)').matches) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (toolSearch) {
    toolSearch.addEventListener('input', renderTabs);
    toolSearch.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        toolSearch.value = '';
        renderTabs();
        toolSearch.blur();
      }
      if (e.key === 'Enter') {
        const first = tabs.querySelector('.tab');
        if (first) first.click();
      }
    });
  }

  document.addEventListener('keydown', e => {
    const ae = document.activeElement;
    const typing = !!ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' ||
      ae.tagName === 'SELECT' || ae.isContentEditable);
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      if (toolSearch) toolSearch.focus();
    }
  });

  function syncFromHash() {
    const id = toolFromHash();
    if (!id || id === active) return;
    active = id;
    document.title = toolName(id) + ' · 工具箱 · StarValley';
    renderTabs();
    const tabEl = document.getElementById('tab-' + id);
    if (tabEl) panel.setAttribute('aria-labelledby', tabEl.id);
    TOOLS[id]();
  }

  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);

  let savedTool = '';
  try { savedTool = localStorage.getItem('sv-tool') || ''; } catch (e) {}
  const initial = toolFromHash() || (hasTool(savedTool) ? savedTool : 'json');
  activate(initial, false);
})();
