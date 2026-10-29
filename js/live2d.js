/* ── StarValley Live2D 看板娘 ─────────────────────────────
 * 按 easy-live2d 官方标准方式加载（Live2DSprite + draggable:false）
 * 库来源：js/vendor/easy-live2d.bundle.js（本地打包 IIFE，含 Pixi 依赖，
 *         无需 import map / CDN，file:// 直开即可用）
 * 模型：js/vendor/live2d-model.js（本地内嵌 data URI，完全离线）
 * 交互：鼠标目光跟随（setParameterValueById 平滑驱动头部/眼球）；
 *       点击模型 → 派发 sv:model-click 事件，由 main.js 打开关于卡片。
 */
(() => {
  const wrap = document.getElementById('live2dWrap');
  const canvas = document.getElementById('live2dCanvas');
  const dbg = document.createElement('div');
  dbg.style.cssText = 'position:fixed;right:14px;bottom:96px;z-index:99;color:#ffd76b;font-size:11.5px;background:rgba(0,0,0,.88);padding:7px 11px;border-radius:8px;max-width:480px;white-space:pre-wrap;line-height:1.6;border:1px solid rgba(255,215,107,.3)';
  dbg.textContent = 'Live2D: 加载中…';
  document.body.appendChild(dbg);
  const step = (s) => { dbg.textContent = 'Live2D: ' + s; };

  (async () => {
    try {
      if (!window.E2L) { throw new Error('easy-live2d bundle 未加载'); }
      if (!window.SV_L2D_MODEL) { throw new Error('Live2D 模型数据未加载'); }
      const { Application, Live2DSprite, Config } = window.E2L;

      Config.MotionGroupIdle = 'Idle';

      const W = wrap.clientWidth || 240;
      const H = wrap.clientHeight || 300;

      const app = new Application();
      await app.init({
        canvas,
        backgroundAlpha: 0,
        width: W,
        height: H,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        antialias: true
      });
      step('Pixi 就绪，加载模型…');

      const sprite = new Live2DSprite({ modelPath: window.SV_L2D_MODEL, draggable: false });
      app.stage.addChild(sprite);
      await sprite.ready;

      /* 等比缩放铺满容器，底部居中（锚点在脚底） */
      const bw = Math.max(sprite.width, 1);
      const bh = Math.max(sprite.height, 1);
      const sc = Math.min(W / bw, H / bh);
      sprite.scale.set(sc);
      sprite.anchor.set(0.5, 1);
      sprite.x = W / 2;
      sprite.y = H;

      /* ── 目光跟随：鼠标位置平滑驱动头部 / 眼球参数 ──
       * 使用 easy-live2d 公开的 setParameterValueById 逐帧写入参数，
       * 每帧向目标值指数平滑（lerp），鼠标移出窗口后缓缓回中。
       * 【临时测试版】加入 VTS 自定义旋转参数候选，验证点头效果。 */
      const PARAMS = [
        { id: 'ParamAngleX',   ax: 30, ay: 0,    s: 0.12 },  // 头部左右转动
        { id: 'ParamAngleY',   ax: 0,  ay: -30,  s: 0.12 },  // 头部上下（向下看为负）
        { id: 'ParamEyeBallX', ax: 0.9, ay: 0,   s: 0.18 },  // 眼球左右
        { id: 'ParamEyeBallY', ax: 0,  ay: 0.7,  s: 0.18 },  // 眼球上下
        { id: 'Param_Angle_Rotation_1_ArtMesh114', ax: 0, ay: -30, s: 0.12 },
        { id: 'Param_Angle_Rotation_2_ArtMesh114', ax: 0, ay: -30, s: 0.12 },
        { id: 'Param_Angle_Rotation_3_ArtMesh114', ax: 0, ay: -30, s: 0.12 },
        { id: 'Param_Angle_Rotation_4_ArtMesh114', ax: 0, ay: -30, s: 0.12 },
        { id: 'Param_Angle_Rotation_5_ArtMesh114', ax: 0, ay: -30, s: 0.12 }
      ].map((p) => ({ ...p, cur: 0, disabled: !sprite.getParameterValueRangeById(p.id) }));
      window.SV_L2D_DEBUG = { params: PARAMS, t: { x: 0, y: 0 } };
      const missing = PARAMS.filter((p) => p.disabled).map((p) => p.id);
      if (missing.length) {
        dbg.style.color = '#ffd76b';
        dbg.textContent = 'Live2D: 目光参数缺失 ' + missing.join(', ');
      } else {
        dbg.remove();
      }
      const target = { x: 0, y: 0 };
      if (window.SV_L2D_DEBUG) window.SV_L2D_DEBUG.t = target;
      const clampN = (v) => Math.max(-1, Math.min(1, v));
      window.addEventListener('mousemove', (e) => {
        /* 以模型自身中心为原点：鼠标相对模型中心的偏移，除以屏幕半宽/半高归一化。
         * 模型在右下角时，鼠标在屏幕中心会得到向左上方的偏移，头部看向鼠标方向。 */
        const r = wrap.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        target.x = clampN((e.clientX - cx) / (window.innerWidth / 2));
        target.y = clampN((e.clientY - cy) / (window.innerHeight / 2));
      }, { passive: true });
      document.addEventListener('mouseleave', () => { target.x = 0; target.y = 0; });
      const follow = () => {
        for (const p of PARAMS) {
          if (p.disabled) continue;
          const goal = p.ax * target.x + p.ay * target.y;
          p.cur += (goal - p.cur) * p.s;
          sprite.setParameterValueById(p.id, p.cur, 1.0);
        }
        requestAnimationFrame(follow);
      };
      requestAnimationFrame(follow);

      /* 点击模型 → 打开关于卡片 */
      canvas.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('sv:model-click'));
      });
    } catch (e) {
      /* 加载失败：隐藏容器，不影响起始页其余功能 */
      console.error('Live2D 加载失败：', e);
      if (wrap) wrap.style.display = 'none';
      dbg.style.color = '#ff7b7b';
      dbg.style.borderColor = 'rgba(255,123,123,.35)';
      dbg.textContent = 'Live2D: ' + (e && e.message || String(e));
    }
  })();
})();
