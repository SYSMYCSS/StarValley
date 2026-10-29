/**
 * External Link Confirmation Module
 * 全站外部链接跳转确认弹窗
 * 用法：在页面中引入 <script src="../external-link-confirm.js"></script>
 */
(function () {
  'use strict';

  // 避免重复初始化
  if (window.__externalLinkConfirmInitialized) return;
  window.__externalLinkConfirmInitialized = true;

  const MODAL_HTML = `
    <div class="elc-overlay" id="elcOverlay" aria-hidden="true">
      <div class="elc-backdrop"></div>
      <div class="elc-modal">
        <div class="elc-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <h3 class="elc-title">即将离开本站</h3>
        <p class="elc-desc">您即将访问以下外部链接，本网站不对该链接的内容和安全性负责。</p>
        <div class="elc-url" id="elcUrl"></div>
        <p class="elc-warning">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          请注意保护个人信息，谨慎输入账号密码。
        </p>
        <div class="elc-actions">
          <button class="elc-btn elc-cancel" id="elcCancel">取消</button>
          <button class="elc-btn elc-confirm" id="elcConfirm">确认离开</button>
        </div>
      </div>
    </div>
  `;

  const MODAL_CSS = `
    .elc-overlay {
      position: fixed; inset: 0; z-index: 99999;
      visibility: hidden; opacity: 0;
      transition: opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .elc-overlay[aria-hidden="false"] { visibility: visible; opacity: 1; }
    .elc-backdrop {
      position: absolute; inset: 0;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    }
    .elc-modal {
      position: absolute; top: 50%; left: 50%;
      transform: translate(-50%, -50%) scale(0.92);
      width: 90%; max-width: 440px;
      background: linear-gradient(135deg, rgba(30, 32, 50, 0.98) 0%, rgba(22, 24, 38, 0.99) 100%);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px; padding: 32px 28px 24px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
      text-align: center;
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .elc-overlay[aria-hidden="false"] .elc-modal { transform: translate(-50%, -50%) scale(1); }
    .elc-icon {
      width: 64px; height: 64px; margin: 0 auto 16px;
      border-radius: 50%;
      background: rgba(243, 156, 18, 0.12);
      border: 1px solid rgba(243, 156, 18, 0.25);
      display: flex; align-items: center; justify-content: center;
      color: #f39c12;
    }
    .elc-title { font-size: 20px; font-weight: 700; color: #fff; margin: 0 0 10px; }
    .elc-desc { font-size: 14px; line-height: 1.6; color: rgba(255,255,255,0.65); margin: 0 0 16px; }
    .elc-url {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px; padding: 12px 16px;
      font-size: 13px; color: #ffc94d; word-break: break-all;
      margin-bottom: 14px; text-align: left; font-family: monospace;
    }
    .elc-warning {
      display: flex; align-items: center; justify-content: center; gap: 6px;
      font-size: 12px; color: rgba(255,255,255,0.45); margin: 0 0 20px;
    }
    .elc-warning svg { color: #e74c3c; flex-shrink: 0; }
    .elc-actions { display: flex; gap: 12px; }
    .elc-btn {
      flex: 1; padding: 12px 20px; border-radius: 12px;
      font-size: 14px; font-weight: 600; cursor: pointer;
      transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      font-family: inherit; border: none;
    }
    .elc-cancel {
      background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
      color: rgba(255,255,255,0.75);
    }
    .elc-cancel:hover { background: rgba(255,255,255,0.1); color: #fff; }
    .elc-confirm {
      background: linear-gradient(135deg, #ffc94d, #ff9d4d); color: #1a1200;
      box-shadow: 0 4px 16px rgba(255, 201, 77, 0.3);
    }
    .elc-confirm:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(255, 201, 77, 0.4); }
  `;

  // 注入样式
  const styleEl = document.createElement('style');
  styleEl.textContent = MODAL_CSS;
  document.head.appendChild(styleEl);

  // 注入弹窗 HTML
  const wrapper = document.createElement('div');
  wrapper.innerHTML = MODAL_HTML;
  document.body.appendChild(wrapper.firstElementChild);

  // 获取元素
  const overlay = document.getElementById('elcOverlay');
  const urlEl = document.getElementById('elcUrl');
  const cancelBtn = document.getElementById('elcCancel');
  const confirmBtn = document.getElementById('elcConfirm');
  let pendingUrl = '';

  function isExternalLink(href) {
    if (!href) return false;
    if (href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('data:')) return false;
    try {
      const url = new URL(href, window.location.origin);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
      return url.hostname !== window.location.hostname;
    } catch (e) { return false; }
  }

  function openModal(url) {
    pendingUrl = url;
    if (urlEl) urlEl.textContent = url;
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    pendingUrl = '';
  }

  // 全局点击拦截（捕获阶段）
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!isExternalLink(href)) return;
    if (link.hasAttribute('data-no-confirm')) return;
    e.preventDefault();
    e.stopPropagation();
    openModal(link.href);
  }, true);

  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (confirmBtn) {
    confirmBtn.addEventListener('click', function () {
      if (pendingUrl) window.open(pendingUrl, '_blank', 'noopener');
      closeModal();
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target.classList.contains('elc-backdrop')) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.getAttribute('aria-hidden') === 'false') closeModal();
  });
})();
