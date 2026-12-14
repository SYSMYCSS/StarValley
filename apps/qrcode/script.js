    const EYE_SHAPES = [
      { id: 'square', name: '方形', icon: 'square' },
      { id: 'circle', name: '圆形', icon: 'circle' },
      { id: 'rounded-square', name: '圆角', icon: 'rounded' },
      { id: 'ring', name: '圆环', icon: 'ring' },
      { id: 'dots', name: '点状', icon: 'dots' },
      { id: 'corner', name: '角落', icon: 'corner' },
      { id: 'plus', name: '十字', icon: 'plus' },
      { id: 'diamond', name: '菱形', icon: 'diamond' }
    ];

    const ELEMENT_SHAPES = [
      { id: 'square', name: '方形', icon: 'square' },
      { id: 'circle', name: '圆点', icon: 'circle' },
      { id: 'semi', name: '半圆', icon: 'semi' },
      { id: 'thin-v', name: '竖条', icon: 'thin-v' },
      { id: 'dots', name: '小点', icon: 'dots' },
      { id: 'star', name: '星形', icon: 'star' },
      { id: 'oval', name: '椭圆', icon: 'oval' },
      { id: 'thin-h', name: '横条', icon: 'thin-h' }
    ];

    function shapeSvg(icon) {
      const c = '#ffc94d';
      const w = '#ffffff';
      const e = '#ff5f5f';
      switch(icon) {
        case 'square': return `<rect x="1" y="1" width="14" height="14" fill="${c}"/><rect x="3" y="3" width="10" height="10" fill="${w}"/><rect x="5" y="5" width="6" height="6" rx="1" fill="${c}"/><circle cx="8" cy="8" r="1" fill="${w}"/><circle cx="8" cy="8" r="0.7" fill="${e}"/>`;
        case 'circle': return `<circle cx="8" cy="8" r="7" fill="${c}"/><circle cx="8" cy="8" r="5.5" fill="${w}"/><circle cx="8" cy="8" r="4" fill="${c}"/><circle cx="8" cy="8" r="2.5" fill="${w}"/><circle cx="8" cy="8" r="1.2" fill="${e}"/>`;
        case 'rounded': return `<rect x="1" y="1" width="14" height="14" rx="3.5" fill="${c}"/><rect x="2.5" y="2.5" width="11" height="11" rx="2.5" fill="${w}"/><rect x="4" y="4" width="8" height="8" rx="1.5" fill="${c}"/><rect x="5.5" y="5.5" width="5" height="5" rx="0.8" fill="${e}"/>`;
        case 'ring': return `<circle cx="8" cy="8" r="7" fill="${c}"/><circle cx="8" cy="8" r="5.5" fill="${w}"/><circle cx="8" cy="8" r="4" fill="${c}"/><circle cx="8" cy="8" r="1.8" fill="${w}"/><circle cx="8" cy="8" r="1" fill="${e}"/>`;
        case 'dots': return `<g><circle cx="2.5" cy="2.5" r="1" fill="${c}"/><circle cx="5.5" cy="2.5" r="1" fill="${c}"/><circle cx="8" cy="2.5" r="1" fill="${c}"/><circle cx="10.5" cy="2.5" r="1" fill="${c}"/><circle cx="13.5" cy="2.5" r="1" fill="${c}"/><circle cx="2.5" cy="5.5" r="1" fill="${c}"/><circle cx="13.5" cy="5.5" r="1" fill="${c}"/><circle cx="2.5" cy="8" r="1" fill="${c}"/><circle cx="5.5" cy="8" r="1" fill="${c}"/><circle cx="8" cy="8" r="1" fill="${e}"/><circle cx="10.5" cy="8" r="1" fill="${c}"/><circle cx="13.5" cy="8" r="1" fill="${c}"/><circle cx="2.5" cy="10.5" r="1" fill="${c}"/><circle cx="13.5" cy="10.5" r="1" fill="${c}"/><circle cx="2.5" cy="13.5" r="1" fill="${c}"/><circle cx="5.5" cy="13.5" r="1" fill="${c}"/><circle cx="8" cy="13.5" r="1" fill="${c}"/><circle cx="10.5" cy="13.5" r="1" fill="${c}"/><circle cx="13.5" cy="13.5" r="1" fill="${c}"/></g>`;
        case 'corner': return `<rect x="1" y="1" width="14" height="14" fill="${c}"/><rect x="3" y="3" width="10" height="10" fill="${w}"/><rect x="5" y="5" width="6" height="6" fill="${c}"/><g fill="${e}"><rect x="5" y="5" width="3" height="1"/><rect x="5" y="5" width="1" height="3"/><rect x="8" y="5" width="3" height="1"/><rect x="10" y="5" width="1" height="3"/><rect x="5" y="8" width="3" height="1"/><rect x="5" y="10" width="1" height="3"/><rect x="8" y="10" width="3" height="1"/><rect x="10" y="10" width="1" height="3"/></g>`;
        case 'plus': return `<rect x="1" y="1" width="14" height="14" fill="${c}"/><rect x="3" y="3" width="10" height="10" fill="${w}"/><rect x="7" y="5" width="2" height="6" rx="1" fill="${c}"/><rect x="5" y="7" width="6" height="2" rx="1" fill="${c}"/><circle cx="8" cy="8" r="0.8" fill="${w}"/><circle cx="8" cy="8" r="1" fill="${e}"/>`;
        case 'diamond': return `<path d="M8 1 L15 8 L8 15 L1 8 Z" fill="${c}"/><path d="M8 3 L13 8 L8 13 L3 8 Z" fill="${w}"/><path d="M8 5 L11 8 L8 11 L5 8 Z" fill="${c}"/><path d="M8 6.5 L9.5 8 L8 9.5 L6.5 8 Z" fill="${w}"/><circle cx="8" cy="8" r="0.7" fill="${e}"/>`;
        case 'semi': return `<path d="M2 8 A6 6 0 0 1 14 8 Z" fill="${c}"/>`;
        case 'thin-v': return `<rect x="6" y="2" width="4" height="12" fill="${c}"/>`;
        case 'thin-h': return `<rect x="2" y="6" width="12" height="4" fill="${c}"/>`;
        case 'star': return `<path d="M8 1 L10 6 L15 6 L11 9 L13 14 L8 11 L3 14 L5 9 L1 6 L6 6 Z" fill="${c}"/>`;
        case 'oval': return `<ellipse cx="8" cy="8" rx="7" ry="4" fill="${c}"/>`;
        default: return `<rect x="2" y="2" width="12" height="12" fill="${c}"/>`;
      }
    }

    let state = {
      text: '',
      level: 'M',
      levelVal: 15,
      rotation: 0,
      shape: 'square',
      margin: 4,
      marginRadius: true,
      eyeShape: 'square',
      elementShape: 'square',
      blackSize: 50,
      darkColor: '#1f2330',
      eyeFrameColor: '#1f2330',
      bgImg: null,
      bgBlur: 0,
      bgMaskColor: '#000000',
      bgMaskOpacity: 50,
      logoImg: null,
      logoSize: 22,
      logoMode: 'auto',
      logoRadius: false,
      logoRadiusColor: '#ffffff'
    };

    /* StarValley 星空背景：本地 canvas 粒子，不依赖网络 */
    function loadBackground() {
      const bg = document.getElementById('bg');
      bg.classList.add('loaded');
      let cv = document.getElementById('bgStars');
      if (!cv) {
        cv = document.createElement('canvas');
        cv.id = 'bgStars';
        cv.style.cssText = 'position:absolute;left:-60px;top:-60px;width:calc(100% + 120px);height:calc(100% + 120px);z-index:-1;pointer-events:none';
        bg.appendChild(cv);
      }
      const c2 = cv.getContext('2d');
      let W = 0, H = 0, dots = [];
      function resize() {
        W = cv.width = (bg.clientWidth || window.innerWidth) + 120;
        H = cv.height = (bg.clientHeight || window.innerHeight) + 120;
        dots = Array.from({ length: Math.min(110, Math.floor(W * H / 16000)) }, () => ({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.3 + .3, tw: Math.random() * 3 + 1, ph: Math.random() * 6.28
        }));
      }
      resize();
      window.addEventListener('resize', resize);
      (function loop(t) {
        c2.clearRect(0, 0, W, H);
        for (const d of dots) {
          const a = .3 + .55 * Math.abs(Math.sin(t / 1000 * d.tw + d.ph));
          c2.beginPath(); c2.fillStyle = 'rgba(255,220,150,' + a.toFixed(3) + ')';
          c2.arc(d.x, d.y, d.r, 0, 6.283); c2.fill();
        }
        requestAnimationFrame(loop);
      })(0);
    }

    function updateThemeIcon(theme) {
      const sun = document.getElementById('iconSun');
      const moon = document.getElementById('iconMoon');
      if (sun) sun.style.display = theme === 'dark' ? 'block' : 'none';
      if (moon) moon.style.display = theme === 'dark' ? 'none' : 'block';
    }

    function initTheme() {
      const theme = localStorage.getItem('theme') || 'dark';
      document.body.setAttribute('data-theme', theme);
      updateThemeIcon(theme);
    }

    function toggleTheme() {
      const current = document.body.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    }

    function toggleSection(header) {
      const section = header.parentElement;
      const body = section.querySelector('.section-body');
      const isOpen = section.classList.contains('open');

      const cleanup = () => {
        body.style.transition = '';
        if (section.classList.contains('open')) {
          body.style.maxHeight = 'none';
          body.style.overflow = 'auto';
        } else {
          body.style.maxHeight = '';
          body.style.overflow = '';
        }
        body.removeEventListener('transitionend', cleanup);
      };

      if (isOpen) {
        const currentHeight = body.scrollHeight;
        body.style.maxHeight = currentHeight + 'px';
        body.style.overflow = 'hidden';
        void body.offsetHeight;
        section.classList.remove('open');
        body.style.maxHeight = '0px';
        body.addEventListener('transitionend', cleanup);
      } else {
        body.style.maxHeight = 'none';
        const targetHeight = body.scrollHeight;
        body.style.maxHeight = '0px';
        body.style.overflow = 'hidden';
        void body.offsetHeight;
        section.classList.add('open');
        body.style.maxHeight = targetHeight + 'px';
        body.addEventListener('transitionend', cleanup);
      }
    }

    function bindRadioGroup(groupId, stateKey, valueKey) {
      const group = document.getElementById(groupId);
      group.querySelectorAll('.radio-item').forEach(item => {
        item.addEventListener('click', () => {
          group.querySelectorAll('.radio-item').forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          state[stateKey] = valueKey ? item.dataset[valueKey] : parseInt(item.dataset.rot || item.dataset.type);
        });
      });
    }

    function buildIconGrid(containerId, items, stateKey) {
      const grid = document.getElementById(containerId);
      grid.innerHTML = '';
      items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'icon-item';
        div.dataset.shape = item.id;
        div.innerHTML = `<svg viewBox="0 0 16 16">${shapeSvg(item.icon)}</svg>`;
        div.title = item.name;
        div.addEventListener('click', () => {
          grid.querySelectorAll('.icon-item').forEach(i => i.classList.remove('active'));
          div.classList.add('active');
          state[stateKey] = item.id;
        });
        grid.appendChild(div);
      });
    }

    function hexToRgb(hex) {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : { r: 31, g: 35, b: 48 };
    }

    function roundRectPath(ctx, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawStar(ctx, cx, cy, outerR, innerR, points) {
      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const angle = (i * Math.PI) / points - Math.PI / 2;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }

    function extractMatrix(data, size, moduleSize, moduleCount) {
      const matrix = [];
      const pxPerModule = Math.floor(moduleSize);
      for (let row = 0; row < moduleCount; row++) {
        matrix[row] = [];
        for (let col = 0; col < moduleCount; col++) {
          const cx = Math.floor(col * moduleSize + moduleSize / 2);
          const cy = Math.floor(row * moduleSize + moduleSize / 2);
          const idx = (cy * size + cx) * 4;
          if (idx >= 0 && idx < data.length - 3) {
            matrix[row][col] = data[idx] < 128 ? 1 : 0;
          } else {
            matrix[row][col] = 0;
          }
        }
      }
      return matrix;
    }

    function detectModuleCount(canvas) {
      const size = canvas.width;
      const ctx = canvas.getContext('2d');
      const data = ctx.getImageData(0, 0, size, size).data;
      const midY = Math.floor(size / 2);
      let firstDarkX = -1;
      for (let x = 0; x < size; x++) {
        if (data[(midY * size + x) * 4] < 128) { firstDarkX = x; break; }
      }
      if (firstDarkX < 0) return 0;
      let transitions = 0, prevDark = false;
      for (let x = firstDarkX; x < size - firstDarkX; x++) {
        const dark = data[(midY * size + x) * 4] < 128;
        if (dark !== prevDark) { transitions++; prevDark = dark; }
      }
      const moduleCount = Math.round((transitions + 1) / 2);
      return moduleCount >= 17 ? moduleCount : 0;
    }

    function applyRotationToCanvas(canvas, rotation) {
      if (rotation === 0) return canvas;
      const size = canvas.width;
      const newCanvas = document.createElement('canvas');
      newCanvas.width = size;
      newCanvas.height = size;
      const ctx = newCanvas.getContext('2d');
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.rotate(rotation * Math.PI / 180);
      ctx.drawImage(canvas, -size / 2, -size / 2);
      ctx.restore();
      return newCanvas;
    }

    function drawElement(ctx, x, y, ms, shape, color, sizeMod) {
      const cx = x + ms / 2;
      const cy = y + ms / 2;
      const r = Math.max(0.5, (ms * 0.42) * sizeMod);

      ctx.fillStyle = `rgb(${color.r},${color.g},${color.b})`;
      switch(shape) {
        case 'circle':
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); break;
        case 'semi':
          ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.lineTo(cx, cy); ctx.fill(); break;
        case 'thin-v':
          ctx.fillRect(cx - r * 0.3, cy - r, r * 0.6, r * 2); break;
        case 'thin-h':
          ctx.fillRect(cx - r, cy - r * 0.3, r * 2, r * 0.6); break;
        case 'dots':
          ctx.beginPath(); ctx.arc(cx, cy, Math.max(0.5, r * 0.5), 0, Math.PI * 2); ctx.fill(); break;
        case 'star':
          drawStar(ctx, cx, cy, r, r * 0.45, 4); break;
        case 'oval':
          ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.5, 0, 0, Math.PI * 2); ctx.fill(); break;
        default:
          const pad = Math.floor(ms * (1 - sizeMod) / 2);
          ctx.fillRect(x + pad, y + pad, Math.max(1, ms - pad * 2), Math.max(1, ms - pad * 2));
      }
    }

    function drawDot(ctx, x, y, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawFinderPattern(ctx, row, col, ms, eyeColor, frameColor, shape, offX, offY) {
      const x = col * ms + (offX || 0);
      const y = row * ms + (offY || 0);
      const s = ms * 7;
      const cx = x + s / 2;
      const cy = y + s / 2;
      const half = s / 2;

      ctx.save();
      ctx.beginPath();
      ctx.rect(x - 1, y - 1, s + 2, s + 2);
      ctx.clip();

      const fc = `rgb(${frameColor.r},${frameColor.g},${frameColor.b})`;
      const ec = `rgb(${eyeColor.r},${eyeColor.g},${eyeColor.b})`;

      switch(shape) {
        case 'circle': {
          // 纯同心圆，无边框
          const r0 = half - ms * 0.1;
          const r1 = half - ms * 0.9;
          const r2 = half - ms * 1.8;
          const r3 = half - ms * 2.6;
          ctx.fillStyle = fc;
          ctx.beginPath(); ctx.arc(cx, cy, r0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(cx, cy, r1, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = fc;
          ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(cx, cy, r3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = ec;
          ctx.beginPath(); ctx.arc(cx, cy, ms * 1.2, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'rounded-square': {
          // 圆角矩形嵌套，无边框
          const pad = ms * 0.4;
          ctx.fillStyle = fc;
          roundRectPath(ctx, x + pad, y + pad, s - pad * 2, s - pad * 2, ms * 1.6); ctx.fill();
          ctx.fillStyle = '#ffffff';
          roundRectPath(ctx, x + ms * 1.4, y + ms * 1.4, s - ms * 2.8, s - ms * 2.8, ms * 0.9); ctx.fill();
          ctx.fillStyle = fc;
          roundRectPath(ctx, x + ms * 2.3, y + ms * 2.3, s - ms * 4.6, s - ms * 4.6, ms * 0.6); ctx.fill();
          ctx.fillStyle = ec;
          roundRectPath(ctx, x + ms * 2.9, y + ms * 2.9, s - ms * 5.8, s - ms * 5.8, ms * 0.35); ctx.fill();
          break;
        }
        case 'ring': {
          ctx.fillStyle = fc;
          ctx.beginPath(); ctx.arc(cx, cy, half, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(cx, cy, half - ms, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = fc;
          ctx.beginPath(); ctx.arc(cx, cy, half - ms * 2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = ec;
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.55, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'dots': {
          const dotR = ms * 0.44;
          for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 7; c++) {
              const px = x + c * ms + ms / 2;
              const py = y + r * ms + ms / 2;
              const ring0 = r === 0 || r === 6 || c === 0 || c === 6;
              const ring1 = r === 1 || r === 5 || c === 1 || c === 5;
              const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
              if (ring0 || center) {
                ctx.fillStyle = (r === 3 && c === 3) ? ec : fc;
                drawDot(ctx, px, py, dotR, ctx.fillStyle);
              }
            }
          }
          break;
        }
        case 'corner': {
          ctx.fillStyle = fc;
          ctx.fillRect(x, y, s, s);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x + ms, y + ms, ms * 5, ms * 5);
          ctx.fillStyle = fc;
          ctx.fillRect(x + ms * 2, y + ms * 2, ms * 3, ms * 3);
          ctx.fillStyle = ec;
          const bLen = ms * 0.85;
          const bW = ms * 0.3;
          const x0 = x + ms * 2.05, y0 = y + ms * 2.05;
          const x1 = x + s - ms * 2.05 - bLen, y1 = y + ms * 2.05;
          const x2 = x + ms * 2.05, y2 = y + s - ms * 2.05 - bLen;
          const x3 = x + s - ms * 2.05 - bLen, y3 = y + s - ms * 2.05 - bLen;
          ctx.fillRect(x0, y0, bLen, bW); ctx.fillRect(x0, y0, bW, bLen);
          ctx.fillRect(x1, y1, bLen, bW); ctx.fillRect(x1 + bLen - bW, y1, bW, bLen);
          ctx.fillRect(x2, y2, bLen, bW); ctx.fillRect(x2, y2 + bLen - bW, bW, bLen);
          ctx.fillRect(x3, y3, bLen, bW); ctx.fillRect(x3 + bLen - bW, y3 + bLen - bW, bW, bLen);
          break;
        }
        case 'plus': {
          ctx.fillStyle = fc;
          ctx.fillRect(x, y, s, s);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x + ms, y + ms, ms * 5, ms * 5);
          ctx.fillStyle = fc;
          const armW = ms * 1.0;
          const armL = ms * 3.0;
          roundRectPath(ctx, cx - armW / 2, cy - armL / 2, armW, armL, armW / 2); ctx.fill();
          roundRectPath(ctx, cx - armL / 2, cy - armW / 2, armL, armW, armW / 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = ec;
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.55, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'diamond': {
          // 菱形嵌套
          ctx.fillStyle = fc;
          ctx.beginPath();
          ctx.moveTo(cx, y + ms * 0.15);
          ctx.lineTo(x + s - ms * 0.15, cy);
          ctx.lineTo(cx, y + s - ms * 0.15);
          ctx.lineTo(x + ms * 0.15, cy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(cx, y + ms * 1.1);
          ctx.lineTo(x + s - ms * 1.1, cy);
          ctx.lineTo(cx, y + s - ms * 1.1);
          ctx.lineTo(x + ms * 1.1, cy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = fc;
          ctx.beginPath();
          ctx.moveTo(cx, y + ms * 2.0);
          ctx.lineTo(x + s - ms * 2.0, cy);
          ctx.lineTo(cx, y + s - ms * 2.0);
          ctx.lineTo(x + ms * 2.0, cy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(cx, y + ms * 2.7);
          ctx.lineTo(x + s - ms * 2.7, cy);
          ctx.lineTo(cx, y + s - ms * 2.7);
          ctx.lineTo(x + ms * 2.7, cy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = ec;
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.8, 0, Math.PI * 2); ctx.fill();
          break;
        }
        default: {
          ctx.fillStyle = fc;
          ctx.fillRect(x, y, s, s);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x + ms, y + ms, ms * 5, ms * 5);
          ctx.fillStyle = fc;
          roundRectPath(ctx, x + ms * 2, y + ms * 2, ms * 3, ms * 3, ms * 0.4);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = ec;
          ctx.beginPath(); ctx.arc(cx, cy, ms * 0.65, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    function getLogoLayout(innerSize, offsetX, offsetY) {
      if (!state.logoImg) return null;
      const logoPct = state.logoSize / 100;
      let logoW, logoH;
      if (state.logoMode === 'square') {
        logoW = Math.floor(innerSize * logoPct);
        logoH = logoW;
      } else {
        logoW = Math.floor(innerSize * logoPct);
        const aspect = state.logoImg.naturalWidth / state.logoImg.naturalHeight;
        logoH = Math.floor(logoW / aspect);
      }
      const x = offsetX + (innerSize - logoW) / 2;
      const y = offsetY + (innerSize - logoH) / 2;
      return { x, y, w: logoW, h: logoH };
    }

    function drawLogo(canvas, ctx, offsetX, offsetY, innerSize) {
      const layout = getLogoLayout(innerSize, offsetX, offsetY);
      if (!layout) return;
      const { x, y, w: logoW, h: logoH } = layout;

      if (state.logoRadius) {
        const radiusColor = hexToRgb(state.logoRadiusColor);
        const pad = Math.max(4, Math.floor(Math.min(logoW, logoH) * 0.1));
        ctx.fillStyle = `rgb(${radiusColor.r},${radiusColor.g},${radiusColor.b})`;
        roundRectPath(ctx, x - pad, y - pad, logoW + pad * 2, logoH + pad * 2, pad);
        ctx.fill();
      }

      ctx.save();
      const clipR = state.logoRadius ? Math.min(logoW, logoH) * 0.15 : 0;
      if (clipR > 0) {
        roundRectPath(ctx, x, y, logoW, logoH, clipR);
        ctx.clip();
      }
      ctx.drawImage(state.logoImg, x, y, logoW, logoH);
      ctx.restore();
    }

    function drawBackground(ctx, size) {
      if (!state.bgImg) return;

      const img = state.bgImg;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(size / iw, size / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (size - dw) / 2;
      const dy = (size - dh) / 2;

      ctx.save();
      ctx.filter = state.bgBlur > 0 ? `blur(${state.bgBlur}px)` : 'none';
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.filter = 'none';
      ctx.restore();

      if (state.bgMaskOpacity > 0) {
        const maskColor = hexToRgb(state.bgMaskColor);
        ctx.fillStyle = `rgba(${maskColor.r},${maskColor.g},${maskColor.b},${state.bgMaskOpacity / 100})`;
        ctx.fillRect(0, 0, size, size);
      }
    }

    function processQRCanvasWithQr(qr, outCanvas) {
      const size = outCanvas.width;
      const ctx = outCanvas.getContext('2d');

      if (!qr._oQRCode || typeof qr._oQRCode.getModuleCount !== 'function') {
        return outCanvas;
      }

      const moduleCount = qr._oQRCode.getModuleCount();
      if (moduleCount < 17) return outCanvas;

      const blackColor = hexToRgb(state.darkColor);
      const lightColor = {r: 255, g: 255, b: 255};
      const eyeColor = hexToRgb(state.eyeColor);
      const eyeFrameColor = hexToRgb(state.eyeFrameColor);
      const blackMod = state.blackSize / 50;
      const whiteMod = 1.0;

      // === 方形渲染 ===

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      drawBackground(ctx, size);

      const rawMarginPx = state.margin > 0 ? Math.floor((size / moduleCount) * state.margin) : 0;
      const maxMarginPx = Math.floor(size * 0.35);
      const marginPx = Math.min(rawMarginPx, maxMarginPx);
      const innerSize = size - marginPx * 2;
      const moduleSize = innerSize / moduleCount;
      const offsetX = marginPx;
      const offsetY = marginPx;

      const logoLayout = state.logoImg ? getLogoLayout(innerSize, offsetX, offsetY) : null;

      for (let row = 0; row < moduleCount; row++) {
        for (let col = 0; col < moduleCount; col++) {
          const isFinder = (row < 8 && col < 8) ||
                           (row < 8 && col >= moduleCount - 8) ||
                           (row >= moduleCount - 8 && col < 8);
          if (isFinder) continue;

          const x = Math.floor(offsetX + col * moduleSize);
          const y = Math.floor(offsetY + row * moduleSize);

          // 跳过落在 logo 区域内的模块，避免 logo 遮挡二维码导致扫码失败
          if (logoLayout) {
            const mx = x + moduleSize / 2;
            const my = y + moduleSize / 2;
            if (mx >= logoLayout.x && mx <= logoLayout.x + logoLayout.w &&
                my >= logoLayout.y && my <= logoLayout.y + logoLayout.h) {
              continue;
            }
          }

          if (qr._oQRCode.isDark(row, col)) {
            drawElement(ctx, x, y, moduleSize, state.elementShape, blackColor, blackMod);
          } else {
            if (state.elementShape !== 'square') {
              const cx = x + moduleSize / 2;
              const cy = y + moduleSize / 2;
              const r = Math.max(0.5, (moduleSize * 0.25) * whiteMod);
              ctx.fillStyle = `rgb(${lightColor.r},${lightColor.g},${lightColor.b})`;
              ctx.beginPath();
              ctx.arc(cx, cy, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      drawFinderPattern(ctx, 0, 0, moduleSize, eyeColor, eyeFrameColor, state.eyeShape, offsetX, offsetY);
      drawFinderPattern(ctx, 0, moduleCount - 7, moduleSize, eyeColor, eyeFrameColor, state.eyeShape, offsetX, offsetY);
      drawFinderPattern(ctx, moduleCount - 7, 0, moduleSize, eyeColor, eyeFrameColor, state.eyeShape, offsetX, offsetY);

      if (state.logoImg) {
        drawLogo(outCanvas, ctx, offsetX, offsetY, innerSize);
      }

      return outCanvas;
    }

    function generateQR() {
      const text = document.getElementById('textInput').value.trim();
      if (!text) { showToast('请输入内容'); return; }
      state.text = text;

      const qrDisplay = document.getElementById('qrDisplay');
      const placeholder = document.getElementById('qrPlaceholder');
      const frame = document.getElementById('qrFrame');

      qrDisplay.innerHTML = '';
      qrDisplay.style.opacity = '0';

      // 启用 Logo 时纠错等级至少提到 H：Logo 会遮挡模块，M 级容错偏低
      let effLevel = state.level;
      if (state.logoImg) {
        const order = ['L', 'M', 'Q', 'H'];
        if (order.indexOf(effLevel) < order.indexOf('H')) effLevel = 'H';
      }

      const QR_SIZE = 300;

      const qrOptions = {
        text: text,
        width: QR_SIZE,
        height: QR_SIZE,
        colorDark: state.darkColor,
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel[effLevel]
      };

      // 关键：用隐藏的脱体元素生成 QR 对象，绝不把 qrcodejs 原生渲染画到可见容器里
      // 避免用户看到"先大后小"的两次渲染切换
      const hiddenHost = document.createElement('div');
      hiddenHost.style.cssText = 'position:fixed;left:-99999px;top:-99999px;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;';
      document.body.appendChild(hiddenHost);
      const qr = new QRCode(hiddenHost, qrOptions);

      placeholder.style.display = 'none';
      frame.classList.remove('has-qr');

      requestAnimationFrame(() => {
        try {
          const tempCanvas = document.createElement('canvas');
          tempCanvas.width = QR_SIZE;
          tempCanvas.height = QR_SIZE;
          const tempCtx = tempCanvas.getContext('2d');
          tempCtx.fillStyle = '#ffffff';
          tempCtx.fillRect(0, 0, QR_SIZE, QR_SIZE);
          tempCtx.fillStyle = state.darkColor;

          let finalCanvas = processQRCanvasWithQr(qr, tempCanvas);
          finalCanvas = applyRotationToCanvas(finalCanvas, state.rotation);

          // 绝对不要对 finalCanvas 再赋值 .width/.height 属性！
          // HTMLCanvasElement 一旦设置 .width 会立即清空整个画布（哪怕值没变）
          // applyRotationToCanvas 已经返回了正确像素尺寸的新画布
          finalCanvas.removeAttribute('style');

          // 将衬底(qr-frame)尺寸设为和画布一致
          frame.style.width = QR_SIZE + 'px';
          frame.style.height = QR_SIZE + 'px';
          frame.style.minWidth = '0';
          frame.style.minHeight = '0';

          // 根据圆角开关设置衬底圆角
          if (state.marginRadius) {
            frame.classList.add('round');
          } else {
            frame.classList.remove('round');
          }

          // 清理隐藏宿主
          if (hiddenHost.parentNode) hiddenHost.parentNode.removeChild(hiddenHost);

          qrDisplay.innerHTML = '';
          qrDisplay.appendChild(finalCanvas);
          qrDisplay.style.opacity = '1';
          frame.classList.add('has-qr');
          showToast('生成成功');
        } catch (e) {
          if (hiddenHost.parentNode) hiddenHost.parentNode.removeChild(hiddenHost);
          console.error('Render error:', e);
          showToast('渲染错误: ' + e.message);
          qrDisplay.style.opacity = '1';
        }
      });

      document.getElementById('downloadBtn').disabled = false;
      document.getElementById('copyBtn').disabled = false;
    }

    function downloadQR() {
      const canvas = document.querySelector('#qrDisplay canvas');
      if (!canvas) return;

      showDownloadDialog(canvas);
    }

    function showDownloadDialog(canvas) {
      const existing = document.getElementById('downloadDialog');
      if (existing) existing.remove();

      const presets = [16, 32, 48, 64, 128, 256, 512, 1024];

      const overlay = document.createElement('div');
      overlay.id = 'downloadDialog';
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:9999;animation:dlgOverlayIn 0.22s ease both;';

      const dialog = document.createElement('div');
      dialog.style.cssText = 'background:var(--card-bg);border:1px solid var(--border);border-radius:16px;padding:24px 28px;min-width:340px;box-shadow:var(--shadow);backdrop-filter:blur(12px);animation:dlgPopIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both;transform-origin:center center;';

      dialog.innerHTML = `
        <div style="color:var(--text-primary);font-size:15px;font-weight:600;margin-bottom:6px;letter-spacing:0.3px;">下载尺寸</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-bottom:16px;">选择预设尺寸或输入自定义方形尺寸</div>
        <div id="dlgPresets" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;"></div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
          <div style="flex:1;height:1px;background:var(--border);"></div>
          <span style="color:var(--text-secondary);font-size:11px;">自定义</span>
          <div style="flex:1;height:1px;background:var(--border);"></div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
          <input id="dlgCustomInput" type="number" min="8" max="4000" value="600" style="flex:1;padding:9px 12px;border-radius:8px;border:1px solid var(--border);background:rgba(255,255,255,0.06);color:var(--text-primary);font-size:13px;outline:none;font-family:inherit;">
          <span style="color:var(--text-secondary);font-size:12px;">px</span>
        </div>
        <div id="dlgErr" style="color:#ff7a7a;font-size:12px;min-height:16px;margin-bottom:14px;"></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;">
          <button id="dlgCancel" style="padding:8px 20px;border-radius:8px;border:1px solid var(--border);background:var(--btn-bg);color:var(--text-primary);cursor:pointer;font-size:13px;font-family:inherit;transition:all 0.15s;">取消</button>
          <button id="dlgOk" style="padding:8px 20px;border-radius:8px;border:none;background:var(--accent);color:#fff;cursor:pointer;font-size:13px;font-weight:500;font-family:inherit;transition:all 0.15s;">下载</button>
        </div>
      `;

      overlay.appendChild(dialog);
      document.body.appendChild(overlay);

      const presetsContainer = dialog.querySelector('#dlgPresets');
      const customInput = dialog.querySelector('#dlgCustomInput');
      const err = dialog.querySelector('#dlgErr');
      let selectedSize = 600;

      presets.forEach((size) => {
        const chip = document.createElement('button');
        chip.className = 'dlg-preset';
        chip.textContent = size;
        chip.dataset.size = size;
        chip.style.cssText = 'padding:8px 0;border-radius:8px;border:1px solid var(--border);background:rgba(255,255,255,0.05);color:var(--text-primary);cursor:pointer;font-size:12px;font-weight:500;font-family:inherit;transition:all 0.15s ease;';
        chip.addEventListener('mouseenter', () => {
          if (!chip.classList.contains('active')) {
            chip.style.background = 'rgba(91,140,255,0.15)';
            chip.style.borderColor = 'var(--accent)';
          }
        });
        chip.addEventListener('mouseleave', () => {
          if (!chip.classList.contains('active')) {
            chip.style.background = 'rgba(255,255,255,0.05)';
            chip.style.borderColor = 'var(--border)';
          }
        });
        chip.addEventListener('click', () => {
          presetsContainer.querySelectorAll('.dlg-preset').forEach((c) => {
            c.classList.remove('active');
            c.style.background = 'rgba(255,255,255,0.05)';
            c.style.borderColor = 'var(--border)';
            c.style.color = 'var(--text-primary)';
          });
          chip.classList.add('active');
          chip.style.background = 'var(--accent)';
          chip.style.borderColor = 'var(--accent)';
          chip.style.color = '#fff';
          selectedSize = size;
          customInput.value = size;
          err.textContent = '';
        });
        presetsContainer.appendChild(chip);
      });

      customInput.addEventListener('input', () => {
        const val = parseInt(customInput.value);
        presetsContainer.querySelectorAll('.dlg-preset').forEach((c) => {
          c.classList.remove('active');
          c.style.background = 'rgba(255,255,255,0.05)';
          c.style.borderColor = 'var(--border)';
          c.style.color = 'var(--text-primary)';
        });
        if (val && val >= 8 && val <= 4000) {
          selectedSize = val;
          err.textContent = '';
        } else {
          err.textContent = val ? '请输入 8 ~ 4000 之间的整数' : '';
        }
      });

      const close = (animated = true) => {
        if (!animated) { overlay.remove(); return; }
        overlay.style.animation = 'dlgOverlayOut 0.18s ease forwards';
        dialog.style.animation = 'dlgPopOut 0.2s cubic-bezier(0.4,0,0.2,1) forwards';
        setTimeout(() => overlay.remove(), 200);
      };

      overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
      dialog.querySelector('#dlgCancel').addEventListener('click', () => close());

      const doDownload = () => {
        const targetSize = parseInt(customInput.value);
        if (!targetSize || targetSize < 8 || targetSize > 4000) {
          err.textContent = '请输入 8 ~ 4000 之间的整数';
          return;
        }
        close();
        performDownload(canvas, targetSize);
      };

      dialog.querySelector('#dlgOk').addEventListener('click', doDownload);
      customInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doDownload();
        if (e.key === 'Escape') close();
      });
      overlay.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
      });

      setTimeout(() => { customInput.focus(); customInput.select(); }, 200);
    }

    function performDownload(canvas, targetSize) {
      let exportCanvas;
      const srcSize = canvas.width;

      if (state.marginRadius) {
        exportCanvas = document.createElement('canvas');
        exportCanvas.width = targetSize;
        exportCanvas.height = targetSize;
        const ctx = exportCanvas.getContext('2d');
        const radius = Math.floor(targetSize * 0.07);
        ctx.beginPath();
        roundRectPath(ctx, 0, 0, targetSize, targetSize, radius);
        ctx.closePath();
        ctx.save();
        ctx.clip();
        ctx.drawImage(canvas, 0, 0, targetSize, targetSize);
        ctx.restore();
      } else {
        exportCanvas = document.createElement('canvas');
        exportCanvas.width = targetSize;
        exportCanvas.height = targetSize;
        const ctx = exportCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(canvas, 0, 0, targetSize, targetSize);
      }

      const link = document.createElement('a');
      link.download = `qrcode_${targetSize}x${targetSize}_${Date.now()}.png`;
      link.href = exportCanvas.toDataURL('image/png');
      link.click();
      showToast(`已下载 ${targetSize}×${targetSize} PNG`);
    }

    function copyText() {
      if (!state.text) return;
      navigator.clipboard.writeText(state.text).then(() => {
        showToast('文本已复制');
      }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = state.text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('文本已复制');
      });
    }

    function clearAll() {
      document.getElementById('textInput').value = '';
      const qrDisplay = document.getElementById('qrDisplay');
      qrDisplay.innerHTML = '';
      qrDisplay.style.opacity = '0';
      document.getElementById('qrPlaceholder').style.display = 'flex';
      const frame = document.getElementById('qrFrame');
      frame.classList.remove('has-qr');
      frame.style.width = '';
      frame.style.height = '';
      frame.style.minWidth = '280px';
      frame.style.minHeight = '280px';
      frame.classList.remove('round');
      document.getElementById('downloadBtn').disabled = true;
      document.getElementById('copyBtn').disabled = true;
      state.text = '';
    }

    function toggleLogoRadius() {
      state.logoRadius = !state.logoRadius;
      const toggle = document.getElementById('logoRadiusToggle');
      const status = document.getElementById('logoRadiusStatus');
      if (state.logoRadius) {
        toggle.classList.add('on');
        status.textContent = '开启';
      } else {
        toggle.classList.remove('on');
        status.textContent = '关闭';
      }
    }

    function toggleMarginRadius() {
      state.marginRadius = !state.marginRadius;
      const toggle = document.getElementById('marginRadiusToggle');
      const status = document.getElementById('marginRadiusStatus');
      const frame = document.getElementById('qrFrame');
      if (state.marginRadius) {
        toggle.classList.add('on');
        status.textContent = '开启';
        frame.classList.add('round');
      } else {
        toggle.classList.remove('on');
        status.textContent = '关闭';
        frame.classList.remove('round');
      }
    }

    function clearLogo() {
      if (state.logoBlobUrl) { URL.revokeObjectURL(state.logoBlobUrl); state.logoBlobUrl = null; }
      state.logoImg = null;
      const uploadArea = document.getElementById('logoUploadArea');
      const preview = document.getElementById('logoPreview');
      const label = document.getElementById('logoUploadLabel');
      const actions = document.getElementById('logoActions');
      uploadArea.classList.remove('has-image');
      preview.style.display = 'none';
      preview.src = '';
      label.style.display = '';
      actions.style.display = 'none';
      document.getElementById('logoInput').value = '';
    }

    function clearBackground() {
      if (state.bgBlobUrl) { URL.revokeObjectURL(state.bgBlobUrl); state.bgBlobUrl = null; }
      state.bgImg = null;
      const uploadArea = document.getElementById('bgUploadArea');
      const preview = document.getElementById('bgPreview');
      const label = document.getElementById('bgUploadLabel');
      const actions = document.getElementById('bgActions');
      uploadArea.classList.remove('has-image');
      preview.style.display = 'none';
      preview.src = '';
      label.style.display = '';
      label.textContent = '点击上传背景图（覆盖二维码区域）';
      actions.style.display = 'none';
      document.getElementById('bgInput').value = '';
    }

    function updateMaskWarning() {
      const warning = document.getElementById('bgMaskWarning');
      if (state.bgImg && state.bgMaskOpacity === 0) {
        warning.style.display = 'block';
      } else {
        warning.style.display = 'none';
      }
    }

    function setupLogoUpload() {
      const input = document.getElementById('logoInput');
      const uploadArea = document.getElementById('logoUploadArea');
      const preview = document.getElementById('logoPreview');
      const label = document.getElementById('logoUploadLabel');
      const actions = document.getElementById('logoActions');

      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (state.logoBlobUrl) URL.revokeObjectURL(state.logoBlobUrl);
        const blobUrl = URL.createObjectURL(file);
        state.logoBlobUrl = blobUrl;
        const img = new Image();
        img.onload = () => {
          state.logoImg = img;
          preview.src = blobUrl;
          preview.style.display = 'block';
          uploadArea.classList.add('has-image');
          label.style.display = 'none';
          actions.style.display = 'flex';
          if (document.getElementById('textInput').value.trim()) {
            generateQR();
          }
        };
        img.src = blobUrl;
      });
    }

    function setupBackgroundUpload() {
      const input = document.getElementById('bgInput');
      const uploadArea = document.getElementById('bgUploadArea');
      const preview = document.getElementById('bgPreview');
      const label = document.getElementById('bgUploadLabel');
      const actions = document.getElementById('bgActions');

      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (state.bgBlobUrl) URL.revokeObjectURL(state.bgBlobUrl);
        const blobUrl = URL.createObjectURL(file);
        state.bgBlobUrl = blobUrl;
        const img = new Image();
        img.onload = () => {
          state.bgImg = img;
          preview.src = blobUrl;
          preview.style.display = 'block';
          uploadArea.classList.add('has-image');
          label.style.display = 'none';
          actions.style.display = 'flex';
          updateMaskWarning();
        };
        img.src = blobUrl;
      });
    }

    function setupLevelSlider() {
      const slider = document.getElementById('levelSlider');
      const valueEl = document.getElementById('levelValue');
      slider.addEventListener('input', () => {
        const val = parseInt(slider.value);
        state.levelVal = val;
        valueEl.textContent = val + '%';
        if (val <= 7) state.level = 'L';
        else if (val <= 15) state.level = 'M';
        else if (val <= 25) state.level = 'Q';
        else state.level = 'H';
      });
    }

    function setupColorSync(colorId, textId, stateKey) {
      const colorInput = document.getElementById(colorId);
      const textInput = document.getElementById(textId);
      colorInput.addEventListener('input', () => {
        state[stateKey] = colorInput.value;
        textInput.value = colorInput.value;
      });
      textInput.addEventListener('change', () => {
        const val = textInput.value.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(val)) {
          state[stateKey] = val;
          colorInput.value = val;
        } else {
          textInput.value = state[stateKey];
        }
      });
    }

    function setupSlider(sliderId, valueId, stateKey, isBlackSize) {
      const slider = document.getElementById(sliderId);
      const valueEl = document.getElementById(valueId);
      slider.addEventListener('input', () => {
        const val = parseInt(slider.value);
        state[stateKey] = val;
        valueEl.textContent = val;
      });
    }

    /* 背景视差已由全站 js/bg-parallax.js 统一接管（可调幅度/可关闭） */

    let analyzerState = {
      currentImage: null,
      lastResult: null
    };

    let modeSwitching = false;

    function switchMode(mode) {
      if (modeSwitching) return;

      const genPanel = document.getElementById('generatorPanel');
      const anaPanel = document.getElementById('analyzerPanel');
      const previewTitle = document.getElementById('previewTitle');
      const genView = document.getElementById('generatorView');
      const anaResultView = document.getElementById('analyzerResultView');

      const syncToggles = (activeMode) => {
        document.querySelectorAll('.mode-toggle').forEach(toggle => {
          toggle.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === activeMode);
          });
        });
      };

      const showPreviewView = (targetMode) => {
        if (targetMode === 'generator') {
          genView.classList.add('switching-in');
          anaResultView.classList.add('switching-out');
          setTimeout(() => {
            anaResultView.style.display = 'none';
            anaResultView.classList.remove('switching-out');
            genView.style.display = 'flex';
            genView.classList.remove('switching-in');
          }, 350);
        } else {
          genView.classList.add('switching-out');
          anaResultView.classList.add('switching-in');
          setTimeout(() => {
            genView.style.display = 'none';
            genView.classList.remove('switching-out');
            anaResultView.style.display = 'flex';
            anaResultView.classList.remove('switching-in');
          }, 350);
        }
      };

      const getCurrentPanel = () => {
        if (anaPanel.classList.contains('active')) return anaPanel;
        if (genPanel.style.display === 'flex' || genPanel.style.display === '') return genPanel;
        return null;
      };

      const prepareAnalyzerContent = () => {
        const emptyState = document.getElementById('analyzerEmptyState');
        const content = document.getElementById('analyzerResultContent');
        if (analyzerState.lastResult) {
          emptyState.style.display = 'none';
          content.style.display = 'block';
        } else {
          emptyState.style.display = 'flex';
          emptyState.innerHTML = `
            <span class="empty-icon-svg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
            <div style="color:var(--text-secondary);font-size:14px;">上传并解析二维码后<br>结果将显示在此处</div>
          `;
          content.style.display = 'none';
        }
      };

      const showPanel = (panel) => {
        panel.style.display = 'flex';
        panel.classList.remove('closing');
        void panel.offsetWidth;
        panel.style.animation = 'panelFadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both';
      };

      modeSwitching = true;

      const currentPanel = getCurrentPanel();

      if (mode === 'generator') {
        previewTitle.textContent = '预 览';
        syncToggles('generator');
        showPreviewView('generator');

        if (currentPanel && currentPanel !== genPanel) {
          currentPanel.classList.add('closing');
          currentPanel.addEventListener('animationend', () => {
            currentPanel.classList.remove('closing', 'active');
            currentPanel.style.display = 'none';
            showPanel(genPanel);
            setTimeout(() => { genPanel.style.animation = ''; modeSwitching = false; }, 450);
          }, { once: true });
        } else {
          showPanel(genPanel);
          setTimeout(() => { genPanel.style.animation = ''; modeSwitching = false; }, 450);
        }
      } else {
        previewTitle.textContent = '解析结果';
        syncToggles('analyzer');
        prepareAnalyzerContent();
        showPreviewView('analyzer');

        if (currentPanel && currentPanel !== anaPanel) {
          currentPanel.classList.add('closing');
          currentPanel.addEventListener('animationend', () => {
            currentPanel.classList.remove('closing');
            currentPanel.style.display = 'none';
            showPanel(anaPanel);
            anaPanel.classList.add('active');
            setTimeout(() => { anaPanel.style.animation = ''; modeSwitching = false; }, 450);
          }, { once: true });
        } else {
          showPanel(anaPanel);
          anaPanel.classList.add('active');
          setTimeout(() => { anaPanel.style.animation = ''; modeSwitching = false; }, 450);
        }
      }
    }

    function setupAnalyzer() {
      const uploadZone = document.getElementById('uploadZone');
      const fileInput = document.getElementById('fileInput');

      uploadZone.addEventListener('click', () => fileInput.click());

      uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('drag-over');
      });

      uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('drag-over');
      });

      uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
      });

      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
      });
    }

    function handleFile(file) {
      if (!file.type.startsWith('image/')) {
        showToast('请选择图片文件');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          analyzerState.currentImage = img;
          document.getElementById('analyzerImage').src = e.target.result;
          document.getElementById('analyzerPreview').classList.add('show');
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    // ========== 稳健解码：应对渐变背景 / 美化二维码 ==========
    function toGrayData(data, w, h) {
      const out = new Uint8ClampedArray(w * h * 4);
      for (let i = 0; i < w * h; i++) {
        const p = i * 4;
        const g = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) | 0;
        out[p] = g; out[p + 1] = g; out[p + 2] = g; out[p + 3] = 255;
      }
      return out;
    }

    function binarizeData(grayData, threshold) {
      const out = new Uint8ClampedArray(grayData.length);
      for (let i = 0; i < grayData.length; i += 4) {
        const v = grayData[i] >= threshold ? 255 : 0;
        out[i] = v; out[i + 1] = v; out[i + 2] = v; out[i + 3] = 255;
      }
      return out;
    }

    // 超大图降采样，控制兜底解码耗时
    function scaledImageData(imageData, width, height, maxDim) {
      const scale = Math.min(1, maxDim / Math.max(width, height));
      if (scale >= 1) return null;
      const w = Math.max(1, Math.round(width * scale));
      const h = Math.max(1, Math.round(height * scale));
      const temp = document.createElement('canvas');
      temp.width = width; temp.height = height;
      temp.getContext('2d').putImageData(imageData, 0, 0);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(temp, 0, 0, w, h);
      return { data: ctx.getImageData(0, 0, w, h).data, width: w, height: h };
    }

    function robustDecodeQR(imageData, width, height) {
      // 1) 原始图像（含反向尝试，兼容反色二维码）
      let code = jsQR(imageData.data, width, height, { inversionAttempts: 'attemptBoth' });
      if (code) return code;
      // 2) 超大图降采样后处理，保证兜底路径速度
      const small = scaledImageData(imageData, width, height, 1600);
      const w = small ? small.width : width;
      const h = small ? small.height : height;
      const src = small ? small.data : imageData.data;
      // 3) 灰度化后再试一次
      const gray = toGrayData(src, w, h);
      code = jsQR(gray, w, h, { inversionAttempts: 'attemptBoth' });
      if (code) return code;
      // 4) 多阈值二值化兜底：渐变背景/圆形码元等美化二维码，
      //    原始图像常因背景噪声识别失败，正确阈值可干净分离深浅模块
      const thresholds = [220, 200, 180, 160, 140, 120, 100, 80];
      for (const t of thresholds) {
        code = jsQR(binarizeData(gray, t), w, h);
        if (code) return code;
      }
      return null;
    }

    function decodeCurrent() {
      if (!analyzerState.currentImage) {
        showToast('请先上传图片');
        return;
      }

      const uploadZone = document.getElementById('uploadZone');
      const statusBar = document.getElementById('analyzerStatus');
      uploadZone.style.pointerEvents = 'none';
      statusBar.className = 'analyzer-status loading';
      statusBar.querySelector('span').textContent = '正在识别二维码...';

      setTimeout(() => {
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = analyzerState.currentImage.width;
          canvas.height = analyzerState.currentImage.height;
          ctx.drawImage(analyzerState.currentImage, 0, 0);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = robustDecodeQR(imageData, canvas.width, canvas.height);

          uploadZone.style.pointerEvents = '';

          if (code) {
            analyzerState.lastResult = code.data;
            statusBar.className = 'analyzer-status success';
            statusBar.querySelector('span').textContent = '解析成功！共 ' + code.data.length + ' 个字符';
            renderAnalyzerResult(code.data);
          } else {
            statusBar.className = 'analyzer-status error';
            statusBar.querySelector('span').textContent = '未识别到二维码';
            renderAnalyzerError();
          }
        } catch (e) {
          uploadZone.style.pointerEvents = '';
          statusBar.className = 'analyzer-status error';
          statusBar.querySelector('span').textContent = '解析错误：' + e.message;
          renderAnalyzerError('解析过程中出现错误：' + e.message);
        }
      }, 150);
    }

    function renderAnalyzerResult(data) {
      const emptyState = document.getElementById('analyzerEmptyState');
      const content = document.getElementById('analyzerResultContent');
      const urlCard = document.getElementById('urlCard');
      const textCard = document.getElementById('textCard');
      const infoCard = document.getElementById('infoCard');
      const visitBtn = document.getElementById('visitWebBtn');

      emptyState.style.display = 'none';
      content.style.display = 'block';

      const isUrl = /^https?:\/\//.test(data);
      const bytes = data.length;
      let format = 'Text';
      if (isUrl) format = 'URL';
      else if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data)) format = 'Email';
      else if (/^tel:/.test(data)) format = 'Phone';
      else if (/^geo:/.test(data)) format = 'Geo';
      else if (/^vCard/.test(data)) format = 'vCard';

      if (isUrl) {
        urlCard.style.display = 'block';
        textCard.style.display = 'none';
        visitBtn.style.display = 'block';
        fetchUrlMetadata(data);
      } else {
        urlCard.style.display = 'none';
        textCard.style.display = 'block';
        document.getElementById('textContent').textContent = data;
        visitBtn.style.display = 'none';
      }

      infoCard.style.display = 'block';
      document.getElementById('infoFormat').textContent = format;
      document.getElementById('infoLength').textContent = bytes + ' 字符';
      document.getElementById('infoRaw').textContent = data;
    }

    async function fetchUrlMetadata(url) {
      const favicon = document.getElementById('urlFavicon');
      const title = document.getElementById('urlTitle');
      const domain = document.getElementById('urlDomain');
      const description = document.getElementById('urlDescription');

      try {
        const urlObj = new URL(url);
        domain.textContent = urlObj.hostname;

        const loadFavicon = (sources, idx) => {
          if (idx >= sources.length) {
            favicon.textContent = urlObj.hostname.charAt(0).toUpperCase();
            return;
          }
          const img = new Image();
          img.referrerPolicy = 'no-referrer';
          let done = false;
          const finishTimer = setTimeout(() => {
            if (!done) { done = true; tryFallback(); }
          }, 3000);
          const tryFallback = () => {
            img.onload = null;
            img.onerror = null;
            img.src = '';
            loadFavicon(sources, idx + 1);
          };
          img.onload = () => {
            if (done) return;
            done = true;
            clearTimeout(finishTimer);
            favicon.textContent = '';
            favicon.appendChild(img);
          };
          img.onerror = () => {
            if (done) return;
            done = true;
            clearTimeout(finishTimer);
            loadFavicon(sources, idx + 1);
          };
          img.src = sources[idx];
        };

        loadFavicon([
          `https://api.iowen.cn/favicon/${urlObj.hostname}.png`,
          `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`,
          `https://${urlObj.hostname}/favicon.ico`
        ], 0);

        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 4000);
          const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
          const resp = await fetch(proxyUrl, { signal: controller.signal });
          clearTimeout(timeoutId);
          const json = await resp.json();
          const html = json.contents;

          const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
          if (titleMatch && titleMatch[1].trim()) {
            title.textContent = titleMatch[1].trim();
          } else {
            title.textContent = urlObj.hostname;
          }

          const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i);
          if (descMatch && descMatch[1]) {
            description.textContent = descMatch[1];
          } else {
            description.textContent = '这是一个网页链接，可以点击下方按钮访问原网页。';
          }
        } catch (e) {
          title.textContent = urlObj.hostname;
          description.textContent = '链接已解析成功，可以点击下方按钮访问网页。';
        }
      } catch {
        title.textContent = '无效链接';
        domain.textContent = url;
        description.textContent = '无法解析此链接的详细信息。';
      }
    }

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function renderAnalyzerError(msg) {
      const emptyState = document.getElementById('analyzerEmptyState');
      const content = document.getElementById('analyzerResultContent');

      emptyState.style.display = 'flex';
      emptyState.innerHTML = `
        <span class="empty-icon-svg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg></span>
        <div style="color:#e57373;font-size:14px;font-weight:600;margin-bottom:6px;">${msg ? '解析错误' : '未识别'}</div>
        <div style="color:var(--text-secondary);font-size:13px;">${escapeHtml(msg || '未能识别出二维码，请确保图片清晰且包含完整的二维码。')}</div>
      `;
      content.style.display = 'none';
    }

    function visitDecodedUrl() {
      if (analyzerState.lastResult && /^https?:\/\//.test(analyzerState.lastResult)) {
        window.open(analyzerState.lastResult, '_blank', 'noopener,noreferrer');
      }
    }

    function beautifyDecoded() {
      if (!analyzerState.lastResult) {
        showToast('暂无解析结果');
        return;
      }

      document.getElementById('textInput').value = analyzerState.lastResult;

      switchMode('generator');

      setTimeout(() => {
        generateQR();
      }, 300);
    }

    function clearAnalyzer() {
      analyzerState.currentImage = null;
      analyzerState.lastResult = null;
      document.getElementById('fileInput').value = '';
      document.getElementById('analyzerPreview').classList.remove('show');

      const statusBar = document.getElementById('analyzerStatus');
      statusBar.className = 'analyzer-status';
      statusBar.querySelector('span').textContent = '上传图片后点击"解析"按钮开始识别';

      const emptyState = document.getElementById('analyzerEmptyState');
      const content = document.getElementById('analyzerResultContent');
      emptyState.style.display = 'flex';
      emptyState.innerHTML = `
        <span class="empty-icon-svg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
        <div style="color:var(--text-secondary);font-size:14px;">上传并解析二维码后<br>结果将显示在此处</div>
      `;
      content.style.display = 'none';
      showToast('已清空');
    }

    function analyzerCopyText() {
      if (analyzerState.lastResult) {
        navigator.clipboard.writeText(analyzerState.lastResult).then(() => {
          showToast('已复制到剪贴板');
        });
      }
    }

    function init() {
      initTheme();
      loadBackground();

      // 初始加载时直接显示已打开的 section 内容，不播放展开动画
      document.querySelectorAll('.section.open .section-body').forEach(body => {
        body.style.transition = 'none';
        body.style.maxHeight = 'none';
        body.style.overflow = 'auto';
        const inner = body.querySelector('.section-inner');
        if (inner) {
          inner.style.opacity = '1';
          inner.style.transform = 'translateY(0)';
          inner.style.transition = 'none';
        }
      });
      // 强制重排后恢复过渡
      requestAnimationFrame(() => {
        document.querySelectorAll('.section-body').forEach(body => {
          body.style.transition = '';
          body.style.maxHeight = '';
          body.style.overflow = '';
        });
        document.querySelectorAll('.section .section-inner').forEach(inner => {
          inner.style.transition = '';
          inner.style.opacity = '';
          inner.style.transform = '';
        });
      });

      buildIconGrid('eyeShapeGrid', EYE_SHAPES, 'eyeShape');
      buildIconGrid('elementShapeGrid', ELEMENT_SHAPES, 'elementShape');

      bindRadioGroup('rotationGroup', 'rotation', 'rot');
      bindRadioGroup('shapeGroup', 'shape', 'shape');

      setupLevelSlider();

      setupSlider('marginSlider', 'marginValue', 'margin');
      setupSlider('blackSizeSlider', 'blackSizeValue', 'blackSize');

      setupColorSync('darkColor', 'darkColorText', 'darkColor');
      setupColorSync('eyeColor', 'eyeColorText', 'eyeColor');
      setupColorSync('eyeFrameColor', 'eyeFrameColorText', 'eyeFrameColor');
      setupColorSync('logoRadiusColor', 'logoRadiusColorText', 'logoRadiusColor');
      setupColorSync('bgMaskColor', 'bgMaskColorText', 'bgMaskColor');

      setupSlider('logoSizeSlider', 'logoSizeValue', 'logoSize');
      bindRadioGroup('logoWidthModeGroup', 'logoMode', 'mode');

      setupSlider('bgBlurSlider', 'bgBlurValue', 'bgBlur');
      setupSlider('bgMaskOpacitySlider', 'bgMaskOpacityValue', 'bgMaskOpacity');
      document.getElementById('bgMaskOpacitySlider').addEventListener('input', (e) => {
        state.bgMaskOpacity = parseInt(e.target.value);
        updateMaskWarning();
      });

      setupLogoUpload();
      setupBackgroundUpload();

      // 初始化模式
      document.getElementById('generatorPanel').style.display = 'flex';
      document.getElementById('analyzerPanel').style.display = 'none';

      // 初始化圆角衬底开关（默认开启）
      const marginToggle = document.getElementById('marginRadiusToggle');
      const marginStatus = document.getElementById('marginRadiusStatus');
      const marginFrame = document.getElementById('qrFrame');
      marginToggle.classList.add('on');
      marginStatus.textContent = '开启';
      marginFrame.classList.add('round');

      document.querySelectorAll('#shapeGroup .radio-item').forEach(item => {
        item.addEventListener('click', () => {
          state.shape = item.dataset.shape;
          document.querySelectorAll('#shapeGroup .radio-item').forEach(i => i.classList.remove('active'));
          item.classList.add('active');
        });
      });

      setupAnalyzer();
    }

    function resetDefaults() {
      state.level = 'M';
      state.levelVal = 15;
      state.rotation = 0;
      state.shape = 'square';
      state.margin = 4;
      state.marginRadius = true;
      state.eyeShape = 'square';
      state.elementShape = 'square';
      state.blackSize = 50;
      state.darkColor = '#1f2330';
      state.eyeColor = '#1f2330';
      state.eyeFrameColor = '#1f2330';
      state.bgImg = null;
      state.bgBlur = 0;
      state.bgMaskColor = '#000000';
      state.bgMaskOpacity = 50;
      state.logoImg = null;
      state.logoSize = 22;
      state.logoMode = 'auto';
      state.logoRadius = false;
      state.logoRadiusColor = '#ffffff';

      document.getElementById('textInput').value = '';
      document.getElementById('levelSlider').value = 15;
      document.getElementById('levelValue').textContent = '15%';
      document.getElementById('marginSlider').value = 4;
      document.getElementById('marginValue').textContent = '4';
      document.getElementById('blackSizeSlider').value = 50;
      document.getElementById('blackSizeValue').textContent = '50';
      document.getElementById('darkColor').value = '#1f2330';
      document.getElementById('darkColorText').value = '#1f2330';
      document.getElementById('eyeColor').value = '#1f2330';
      document.getElementById('eyeColorText').value = '#1f2330';
      document.getElementById('eyeFrameColor').value = '#1f2330';
      document.getElementById('eyeFrameColorText').value = '#1f2330';
      document.getElementById('logoRadiusColor').value = '#ffffff';
      document.getElementById('logoRadiusColorText').value = '#ffffff';
      document.getElementById('logoSizeSlider').value = 22;
      document.getElementById('logoSizeValue').textContent = '22%';
      document.getElementById('bgBlurSlider').value = 0;
      document.getElementById('bgBlurValue').textContent = '0';
      document.getElementById('bgMaskColor').value = '#000000';
      document.getElementById('bgMaskColorText').value = '#000000';
      document.getElementById('bgMaskOpacitySlider').value = 50;
      document.getElementById('bgMaskOpacityValue').textContent = '50%';

      document.querySelectorAll('#rotationGroup .radio-item').forEach(i => i.classList.remove('active'));
      document.querySelector('#rotationGroup [data-rot="0"]').classList.add('active');
      document.querySelectorAll('#shapeGroup .radio-item').forEach(i => i.classList.remove('active'));
      document.querySelector('#shapeGroup [data-shape="square"]').classList.add('active');
      document.querySelectorAll('#logoWidthModeGroup .radio-item').forEach(i => i.classList.remove('active'));
      document.querySelector('#logoWidthModeGroup [data-mode="auto"]').classList.add('active');

      document.querySelectorAll('.icon-grid .icon-item').forEach(i => i.classList.remove('active'));
      document.querySelector('#eyeShapeGrid [data-shape="square"]').classList.add('active');
      document.querySelector('#elementShapeGrid [data-shape="square"]').classList.add('active');

      document.getElementById('eyeShapeGrid').classList.remove('disabled');

      const logoToggle = document.getElementById('logoRadiusToggle');
      const logoStatus = document.getElementById('logoRadiusStatus');
      logoToggle.classList.remove('on');
      logoStatus.textContent = '关闭';

      const marginToggle = document.getElementById('marginRadiusToggle');
      const marginStatus = document.getElementById('marginRadiusStatus');
      marginToggle.classList.add('on');
      marginStatus.textContent = '开启';
      document.getElementById('qrFrame').classList.add('round');

      clearLogo();
      clearBackground();
      updateMaskWarning();
    }

    document.addEventListener('DOMContentLoaded', init);