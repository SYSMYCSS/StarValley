
/* ── 星点氛围层 ── */
(function(){
  const box=document.getElementById('stars');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const frag=document.createDocumentFragment();
  for(let i=0;i<54;i++){
    const s=document.createElement('i');
    const size=(Math.random()*1.6+0.7).toFixed(1);
    const o=(Math.random()*0.55+0.18).toFixed(2);
    const d=(Math.random()*5+3).toFixed(1);
    s.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*62).toFixed(1)}%;`+
      `width:${size}px;height:${size}px;--o:${o};--d:${d}s;animation-delay:${(Math.random()*6).toFixed(1)}s`;
    frag.appendChild(s);
  }
  box.appendChild(frag);
})();

/* ── 时间与问候 ── */
const timeEl=document.getElementById('time');
const greetEl=document.getElementById('greet');
const dateEl=document.getElementById('date');
let lastMin=-1;
function greet(h){
  if(h<5) return '夜深了，注意休息';
  if(h<11) return '早上好，欢迎回到星谷';
  if(h<13) return '中午好，星谷正午';
  if(h<18) return '下午好，继续前行';
  return '晚上好，欢迎回到星谷';
}
function tick(){
  const n=new Date();
  const hh=String(n.getHours()).padStart(2,'0');
  const mm=String(n.getMinutes()).padStart(2,'0');
  const v=hh+':'+mm;
  if(timeEl.textContent!==v){
    timeEl.textContent=v;
    if(lastMin!==-1 && lastMin!==n.getMinutes()){
      timeEl.classList.remove('tick'); void timeEl.offsetWidth; timeEl.classList.add('tick');
    }
    lastMin=n.getMinutes();
  }
  greetEl.textContent=greet(n.getHours());
  dateEl.innerHTML=n.toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric'})
    +'  ·  <b>'+n.toLocaleDateString('zh-CN',{weekday:'long'})+'</b>';
}
tick(); setInterval(tick,1000);

/* ── 搜索 ── */
const searchBox=document.getElementById('searchBox');
const q=document.getElementById('q');
/* 小屏搜索框窄，占位文案改用短句，避免被引擎按钮截断 */
const qPlaceholderFull=q.placeholder;
const qMq=window.matchMedia('(max-width:640px)');
function syncSearchPlaceholder(){ q.placeholder=qMq.matches?'搜索或输入网址':qPlaceholderFull; }
syncSearchPlaceholder();
qMq.addEventListener('change',syncSearchPlaceholder);
const searchForm=document.getElementById('searchForm');
const ENGINES={
  bing:{label:'Bing',url:'https://www.bing.com/search?q='},
  baidu:{label:'百度',url:'https://www.baidu.com/s?wd='},
  so:{label:'360',url:'https://www.so.com/s?q='}
};
const engineBtn=document.getElementById('engineBtn');
const engineMenu=document.getElementById('engineMenu');
const engineLabel=document.getElementById('engineLabel');
let engineKey=localStorage.getItem('sv-engine')||'baidu';
if(!ENGINES[engineKey]) engineKey='baidu';
function setEngine(k){
  engineKey=k;
  engineLabel.textContent=ENGINES[k].label;
  engineMenu.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.e===k));
  localStorage.setItem('sv-engine',k);
}
function closeEngineMenu(){
  engineMenu.classList.remove('open');
  engineBtn.classList.remove('open');
  engineBtn.setAttribute('aria-expanded','false');
  syncCardScrim();
}
engineBtn.addEventListener('click',e=>{
  e.stopPropagation();
  const open=engineMenu.classList.toggle('open');
  engineBtn.classList.toggle('open',open);
  engineBtn.setAttribute('aria-expanded',String(open));
  syncCardScrim();
});
engineBtn.addEventListener('mousedown',e=>e.preventDefault());
engineMenu.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  setEngine(b.dataset.e); closeEngineMenu();
});
engineMenu.addEventListener('mousedown',e=>e.preventDefault());
setEngine(engineKey);
function doSearch(v){
  v=v.trim(); if(!v) return;
  window.open(ENGINES[engineKey].url+encodeURIComponent(v),'_blank','noopener');
  q.blur();
  pushHistory(v);
  renderHistory();
}

/* ── 搜索历史：localStorage 缓存池 150 条，只显示最近 11 条，最新在前、自动去重提顶 ── */
const HISTORY_KEY='sv-history', HISTORY_MAX=150, DISPLAY_MAX=11;
const DEFAULT_SUGGESTIONS=['StarValley 是什么','南京 天气','星空壁纸 高清'];
const sugHistory=document.getElementById('sugHistory');
function getHistory(){
  try{
    const a=JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]');
    return Array.isArray(a)?a.filter(x=>x&&typeof x==='string'):[];
  }catch(e){return [];}
}
function saveHistory(list){
  try{ localStorage.setItem(HISTORY_KEY,JSON.stringify(list.slice(0,HISTORY_MAX))); }catch(e){}
}
function pushHistory(v){
  v=(v||'').trim(); if(!v) return;
  const h=getHistory().filter(x=>x!==v); /* 相同条目提上来，不增加额外项 */
  h.unshift(v);
  saveHistory(h);
}
function removeHistory(v){
  saveHistory(getHistory().filter(x=>x!==v));
  renderHistory();
}
function clearHistory(){
  saveHistory([]);
  renderHistory();
}
function renderHistory(){
  if(!sugHistory) return;
  const h=getHistory().slice(0,DISPLAY_MAX);
  const list=h.length?h:DEFAULT_SUGGESTIONS;
  let html='<span class="sh-title">'+(h.length?'搜索历史':'试试搜索')+'</span>';
  list.forEach(v=>{
    const esc=String(v).replace(/"/g,'&quot;').replace(/</g,'&lt;');
    html+='<div class="sh-row">'
      +'<button type="button" class="sh-go" data-q="'+esc+'">'
      +'<svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-88v32a8,8,0,0,1-16,0V136h-8a8,8,0,0,1,0-16h24A8,8,0,0,1,144,128Z"/></svg>'
      +esc+'<span>搜索</span></button>'
      +'<button type="button" class="sh-del" data-v="'+esc+'" aria-label="删除 '+esc+'" title="删除">'
      +'<svg width="15" height="15" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216,48H176V40a16,16,0,0,0-16-16H96A16,16,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40h64v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg></button></div>';
  });
  if(h.length){
    html+='<button type="button" class="sh-clear">清空所有搜索历史</button>';
  }
  sugHistory.innerHTML=html;
}
renderHistory();
searchForm.addEventListener('submit',e=>{e.preventDefault();doSearch(q.value);});
/* ── 聚焦布局：搜索栏 easeCubic 上移至视口上部固定位置（顶部 22%），
      下拉面板高度适配视口（底部留 12px），超高时历史区内部滚动 ── */
const suggestEl=document.getElementById('suggest');
const FOCUS_TOP_RATIO=0.22, PANEL_BOTTOM_GAP=12;
function layoutFocus(){
  const r=searchBox.getBoundingClientRect();
  const target=Math.round(window.innerHeight*FOCUS_TOP_RATIO);
  const shift=Math.round(target-r.top);
  /* 覆盖入场延迟 .24s，保证上移动画立即以 easeCubic 开始 */
  searchBox.style.transitionDelay='0s';
  searchBox.style.transform=shift?('translateY('+shift+'px)'):'';
  /* 面板从上移后的搜索栏位置向下延伸，取足可用高度 */
  const topAfter=r.top+shift;
  const maxH=Math.floor(window.innerHeight-(topAfter+r.height+10)-PANEL_BOTTOM_GAP);
  suggestEl.style.maxHeight=Math.max(180,maxH)+'px';
}
function clearFocusLayout(){
  searchBox.style.transform='';
  suggestEl.style.maxHeight='';
}
let focusExitTimer=null;
q.addEventListener('focus',()=>{
  clearTimeout(focusExitTimer);
  document.body.classList.remove('focus-exit');
  searchBox.classList.add('focused');document.body.classList.add('focus-mode');
  closeWeather();closeAstro();openPanel(false);
  renderHistory();
  layoutFocus();
});
q.addEventListener('blur',()=>focusExitTimer=setTimeout(()=>{
  if(document.activeElement===q) return; /* 已重新聚焦则取消退出 */
  if(suggestEl.contains(document.activeElement)) return; /* 焦点转入下拉面板内（键盘 Tab 等），保持聚焦模式 */
  clearFocusLayout(); /* 先清 transform，同帧内与类切换一起以 .42s 统一回位 */
  document.body.classList.add('focus-exit');
  searchBox.classList.remove('focused');
  document.body.classList.remove('focus-mode');
  focusExitTimer=setTimeout(()=>document.body.classList.remove('focus-exit'),500);
},60));
window.addEventListener('resize',()=>{
  if(document.body.classList.contains('focus-mode')) layoutFocus();
});
/* 聚焦模式下，下拉面板内任意位置的 mousedown 都阻止默认行为：防止焦点从搜索框移走
   （mousedown 默认会把焦点移到可聚焦元素或 body 上，触发 blur → 聚焦模式退出、面板随
   搜索栏回位，导致点击面板空白、磁贴间隙、历史空白也被当成“离开搜索”而复位）。
   真正的失焦复位只应来自点击面板外部区域或 Tab 移出面板。
   仅放行可滚动容器（历史列表）右侧滚动条的拖拽。 */
suggestEl.addEventListener('mousedown',e=>{
  if(!document.body.classList.contains('focus-mode')) return;
  const hitScrollbar=(el,cx)=>{
    const r=el.getBoundingClientRect();
    const ov=getComputedStyle(el).overflowY;
    return (ov==='auto'||ov==='scroll')&&cx>r.right-18;
  };
  for(let el=e.target;el&&el!==suggestEl;el=el.parentElement){
    if(hitScrollbar(el,e.clientX)) return;
  }
  if(hitScrollbar(suggestEl,e.clientX)) return;
  e.preventDefault();
});
/* 点击搜索框容器（图标、提示键、边框等非输入区）时：已聚焦则保持焦点，
   未聚焦则聚焦到输入框，避免这类点击把焦点落到 body 而误触发失焦复位 */
searchBox.addEventListener('mousedown',e=>{
  if(e.target===q) return;
  if(e.target.closest&&e.target.closest('#engineMenu')) return;
  e.preventDefault();
  if(!document.body.classList.contains('focus-mode')) q.focus();
});
document.getElementById('suggest').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.classList.contains('sh-del')){ removeHistory(b.dataset.v); return; }
  if(b.classList.contains('sh-clear')){ clearHistory(); return; }
  if(!b.dataset.q) return; /* 添加/管理等无搜索词按钮 */
  doSearch(b.dataset.q);
});
document.addEventListener('keydown',e=>{
  const ae=document.activeElement;
  const typing=!!ae && (ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'||ae.tagName==='SELECT'||ae.isContentEditable);
  if(e.key==='/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey){
    e.preventDefault(); q.focus();
  }
});

/* ── 统一卡片模糊遮罩（管理/关于等窗口级卡片） ──────────── */
const cardScrim=document.getElementById('cardScrim');
function isAnyCardOpen(){
  return !tileMgr.hidden||!tileAdd.hidden||
    aboutPop.classList.contains('open');
}
function syncCardScrim(){ cardScrim.classList.toggle('on',isAnyCardOpen()); }
cardScrim.addEventListener('click',()=>{
  closeEngineMenu();closeTileMgr();closeTileAdd();closeAbout();
});

/* ── 设置面板 ── */
const panel=document.getElementById('panel');
const scrim=document.getElementById('scrim');
function syncScrim(){
  scrim.classList.toggle('on',panel.classList.contains('on')||
    astroPop.classList.contains('on')||weatherPop.classList.contains('on'));
}
function openPanel(v){
  panel.classList.toggle('on',v);
  if(v){ closeAstro();closeWeather(); }
  syncScrim();
  document.body.style.overflow=v?'hidden':'';
}
document.getElementById('openPanel').onclick=()=>openPanel(true);
document.getElementById('closePanel').onclick=()=>openPanel(false);
scrim.onclick=()=>{ openPanel(false); closeAstro(); closeWeather(); };
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAstro();closeWeather();closeEngineMenu();openPanel(false);closeTileMgr();closeTileAdd();closeAbout();}});

/* ── 壁纸切换（保留 hero + 自定义壁纸 API） ── */
const bgImg=document.getElementById('bgImg');
const savedWall=localStorage.getItem('sv-wall');
if(savedWall&&savedWall.startsWith('assets/hero')) setWall(savedWall,true);
function crossfadeWall(url,instant){
  if(!instant) bgImg.classList.add('switching');
  bgImg.style.opacity=0;
  setTimeout(()=>{
    bgImg.src=url;
    /* 工具页壁纸层跟随首页壁纸（含自定义壁纸 API） */
    const tpWallImg=document.getElementById('tpWallImg');
    if(tpWallImg) tpWallImg.src=url;
    bgImg.onload=()=>{
      bgImg.style.opacity=1;
      if(!instant){ bgImg.style.animation='none'; bgImg.classList.remove('switching'); }
    };
  },instant?0:700);
}
function setWall(name,silent){
  const cur=bgImg.getAttribute('src');
  if(!silent && name===cur) return;
  crossfadeWall(name,silent);
  localStorage.setItem('sv-wall',name);
}

/* ── 主题色 ── */
const swatches=document.getElementById('swatches');
const savedAccent=localStorage.getItem('sv-accent');
if(savedAccent) setAccent(savedAccent,true);
function setAccent(c,silent){
  if(!silent && c===getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()) return;
  document.documentElement.style.setProperty('--accent',c);
  window.SV_ACCENT_HEX=c;
  const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);
  window.SV_ACCENT_RGB=r+','+g+','+b;
  swatches.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));
  localStorage.setItem('sv-accent',c);
}
swatches.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; setAccent(b.dataset.c);
});

/* ── 入场揭示 ── */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* ── 截图状态声明 ── */
window.__UI_CAPTURE__={
  states:[
    {id:"home",  label:"起始页 · 默认"},
    {id:"focus", label:"搜索聚焦", go:async()=>{document.getElementById('q').focus();}},
    {id:"panel", label:"设置面板", go:async()=>{openPanel(true);}}
  ],
  reset:async()=>{
    openPanel(false);
    document.getElementById('q').blur();
    searchBox.classList.remove('focused');
    document.body.style.overflow='';
  }
};

/* ── 极简模式：一键关闭全部特效/动画，设置面板只保留本开关 ── */
const MINIMAL_KEY='sv-minimal';
const minimalToggle=document.getElementById('minimalToggle');
let minimalPrev={bgfx:null};   /* 记录关闭前的开关状态，退出极简时恢复 */
function minimalOn(){ return localStorage.getItem(MINIMAL_KEY)==='1'; }
function applyMinimal(on){
  document.body.classList.toggle('minimal',on);
  minimalToggle.classList.toggle('on',on);
  minimalToggle.setAttribute('aria-checked',String(on));
  if(on){
    /* 背景视差：暂停并记录原状态（silent：不改写持久配置） */
    if(window.SV_BGFX){ minimalPrev.bgfx=window.SV_BGFX.get().enabled; window.SV_BGFX.setEnabled(false,true); }
    /* 星相运轨：关闭侧边栏 */
    closeAstro();
    /* 自定义壁纸 API 图：恢复本地壁纸 */
    const cur=document.getElementById('bgImg').getAttribute('src');
    if(cur&&!cur.startsWith('assets/')){
      const saved=localStorage.getItem('sv-wall');
      setWall(saved&&saved.startsWith('assets/')?saved:'assets/hero.jpg',true);
    }
  }else{
    if(window.SV_BGFX&&minimalPrev.bgfx!=null) window.SV_BGFX.setEnabled(minimalPrev.bgfx,true);
    syncBgfx();
  }
}
minimalToggle.addEventListener('click',()=>{
  const on=!minimalOn();
  localStorage.setItem(MINIMAL_KEY,on?'1':'0');
  applyMinimal(on);
});

/* ── 自定义壁纸 API ── */
const apiInput=document.getElementById('apiInput');
const apiToggle=document.getElementById('apiToggle');
const toastEl=document.getElementById('toast');
let toastTimer=null;

function apiEnabled(){ return localStorage.getItem('sv-api-on')==='1'; }
function setApiEnabled(on){
  localStorage.setItem('sv-api-on',on?'1':'0');
  apiToggle.classList.toggle('on',on);
  apiToggle.setAttribute('aria-checked',on);
}
function showToast(msg,isErr){
  toastEl.textContent=msg;
  toastEl.classList.toggle('err',!!isErr);
  toastEl.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toastEl.classList.remove('on'),2600);
}
/* 递归在 JSON 里找第一张图片地址 */
function findImageUrl(o){
  if(typeof o==='string'){
    if(/^(https?:)?\/\//i.test(o)&&/\.(jpe?g|png|webp|gif|avif|bmp)(\?|#|$)/i.test(o)) return o;
    return null;
  }
  if(Array.isArray(o)){
    for(const it of o){ const r=findImageUrl(it); if(r) return r; }
    return null;
  }
  if(o&&typeof o==='object'){
    for(const k of ['url','image','img','src','wallpaper','wallpapers','pic','thumb','thumbnail','data','urls','cover','photo','photos']){
      if(o[k]!=null){ const r=findImageUrl(o[k]); if(r) return r; }
    }
    for(const k of Object.keys(o)){ const r=findImageUrl(o[k]); if(r) return r; }
  }
  return null;
}
/* 宽松兜底：收集 JSON 里所有 http(s) URL，取第一个能加载成功的当图片（适配无扩展名图床如 picsum） */
function collectUrls(o,out){
  if(typeof o==='string'){ if(/^https?:/i.test(o)) out.push(o); return; }
  if(Array.isArray(o)){ for(const it of o) collectUrls(it,out); return; }
  if(o&&typeof o==='object'){ for(const k of Object.keys(o)) collectUrls(o[k],out); }
}
async function firstLoadable(urls){
  for(const u of urls){
    try{ await loadImg(u); return u; }catch(e){}
  }
  return null;
}
function loadImg(url){
  return new Promise((resolve,reject)=>{
    const im=new Image();
    im.onload=()=>resolve(url);
    im.onerror=()=>reject(new Error('image load failed'));
    im.src=url;
  });
}
function setBgFromUrl(url){ crossfadeWall(url); }
async function loadWallFromApi(silent){
  const api=(localStorage.getItem('sv-api')||'').trim();
  if(!api){ if(!silent) showToast('请先在设置中填写 API 地址',true); return; }
  const fail=(msg)=>{ if(!silent) showToast(msg,true); };
  try{
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),12000);
    let res;
    try{
      /* cache:'no-store'：不依赖/不写入浏览器缓存，每次启动都重新获取 */
      res=await fetch(api,{mode:'cors',cache:'no-store',signal:ctrl.signal});
    }catch(e){
      clearTimeout(timer);
      /* CORS / 网络失败：直接当图片直链加载（img.src=远端地址，不经本地） */
      await loadImg(api);
      setBgFromUrl(api);
      if(!silent) showToast('壁纸已更新');
      return;
    }
    clearTimeout(timer);
    const ct=(res.headers.get('content-type')||'').toLowerCase();
    if(res.ok){
      if(ct.includes('json')){
        const data=await res.json();
        let url=findImageUrl(data);
        if(!url){
          /* 宽松兜底：无扩展名图床（如 picsum 的 download_url） */
          const urls=[]; collectUrls(data,urls);
          url=urls.length?await firstLoadable(urls):null;
        }
        if(!url) throw new Error('JSON 中未找到图片地址');
        /* JSON 返回的图片地址 → img.src 直引远端原图，不下载不缓存 */
        await loadImg(url);
        setBgFromUrl(url);
        if(!silent) showToast('壁纸已更新');
      }else if(ct.startsWith('image/')){
        /* 二进制图片 API 无 URL 可引：仅载入内存（objectURL 随页面销毁，不落盘） */
        const blob=await res.blob();
        setBgFromUrl(URL.createObjectURL(blob));
        if(!silent) showToast('壁纸已更新');
      }else{
        /* 未知类型：当作图片直链试一次 */
        await loadImg(api);
        setBgFromUrl(api);
        if(!silent) showToast('壁纸已更新');
      }
    }else{
      await loadImg(api);
      setBgFromUrl(api);
      if(!silent) showToast('壁纸已更新');
    }
  }catch(e){
    try{
      await loadImg(api);
      setBgFromUrl(api);
      if(!silent) showToast('壁纸已更新');
    }catch(e2){
      fail('壁纸加载失败，请检查 API 地址');
    }
  }
}

/* 初始化与事件 */
apiInput.value=localStorage.getItem('sv-api')||'';
apiInput.addEventListener('input',()=>localStorage.setItem('sv-api',apiInput.value.trim()));
apiToggle.addEventListener('click',()=>{
  if(!apiToggle.classList.contains('on') && !(localStorage.getItem('sv-api')||'').trim()){
    showToast('请先填写 API 地址',true);
    return;
  }
  setApiEnabled(!apiToggle.classList.contains('on'));
});
setApiEnabled(apiEnabled());

/* 启动时自动获取 API 壁纸：填写了 API 且开关开启 → 空闲后静默拉取（失败不打扰首屏）
   极简模式：不使用自定义 API，跳过 */
(function bootApiWall(){
  if(minimalOn()) return;
  if(!apiEnabled()) return;
  if(!(localStorage.getItem('sv-api')||'').trim()) return;
  const doBoot=()=>loadWallFromApi(true);
  if('requestIdleCallback' in window){
    requestIdleCallback(()=>setTimeout(doBoot,400),{timeout:6000});
  }else{
    window.addEventListener('load',()=>setTimeout(doBoot,600));
  }
})();

/* ── 背景跟随设置 ── */
const bgfxToggle=document.getElementById('bgfxToggle');
const bgfxRange=document.getElementById('bgfxRange');
const bgfxVal=document.getElementById('bgfxVal');
function paintBgfxRange(){
  const min=+bgfxRange.min||0, max=+bgfxRange.max||100, v=+bgfxRange.value||0;
  const pct=max>min?Math.round((v-min)/(max-min)*100):0;
  const ac=window.SV_ACCENT_HEX||'#ffc94d';
  bgfxRange.style.background='linear-gradient(90deg, '+ac+' 0%, '+ac+' '+pct+'%, rgba(255,255,255,.14) '+pct+'%)';
}
function syncBgfx(){
  if(!window.SV_BGFX) return;
  const st=window.SV_BGFX.get();
  bgfxToggle.classList.toggle('on',st.enabled);
  bgfxToggle.setAttribute('aria-checked',String(st.enabled));
  bgfxRange.value=st.strength;
  bgfxVal.textContent=st.strength+'px';
  paintBgfxRange();
}
bgfxToggle.addEventListener('click',()=>{
  if(!window.SV_BGFX) return;
  window.SV_BGFX.setEnabled(!window.SV_BGFX.get().enabled);
  syncBgfx();
});
bgfxRange.addEventListener('input',()=>{
  if(!window.SV_BGFX) return;
  window.SV_BGFX.setStrength(parseInt(bgfxRange.value,10));
  bgfxVal.textContent=bgfxRange.value+'px';
  paintBgfxRange();
});
syncBgfx();

/* ── 星相运轨 ── */
const astroBtn=document.getElementById('astroBtn');
const astroPop=document.getElementById('astroPop');
let astroRunning=false,astroRaf=null;
let astroAnimate=null;   /* 由星轨 IIFE 注入的动画步进 */
function startAstro(){
  if(astroRunning||!astroAnimate) return;
  astroRunning=true;
  const loop=()=>{
    if(!astroRunning) return;
    astroAnimate();
    astroRaf=requestAnimationFrame(loop);
  };
  loop();
}
function closeAstro(){
  astroPop.classList.remove('on');
  astroBtn.classList.remove('on');
  astroRunning=false;
  if(astroRaf) cancelAnimationFrame(astroRaf);
  syncScrim();
}
astroBtn.addEventListener('click',e=>{
  e.stopPropagation();
  const willOpen=!astroPop.classList.contains('on');
  astroPop.classList.toggle('on',willOpen);
  astroBtn.classList.toggle('on',willOpen);
  if(willOpen){ closeWeather(); openPanel(false); startAstro(); showZenith(); }
  else closeAstro();
  syncScrim();
});
document.getElementById('astroClose').addEventListener('click',e=>{
  e.stopPropagation(); closeAstro();
});
document.addEventListener('click',e=>{
  if(astroPop.classList.contains('on')&&!astroPop.contains(e.target)&&!astroBtn.contains(e.target)) closeAstro();
  if(weatherPop.classList.contains('on')&&!weatherPop.contains(e.target)&&!weatherBtn.contains(e.target)) closeWeather();
  if(engineMenu.classList.contains('open')&&!engineMenu.contains(e.target)&&!engineBtn.contains(e.target)) closeEngineMenu();
});

(function(){
  const cv=document.getElementById('astroCanvas');
  if(!cv||!cv.getContext) return;
  const ctx=cv.getContext('2d');
  const W=cv.width,H=cv.height,cx=W/2,cy=H/2;
  const stars=Array.from({length:58},()=>({
    r:Math.sqrt(Math.random())*Math.min(W,H)*0.44,
    a:Math.random()*Math.PI*2,
    sp:(Math.random()*0.5+0.14)*(Math.random()<0.5?-1:1),
    s:Math.random()*1.8+0.6,
    c:Math.random()<0.12?'accent':'236,240,248',
    o:Math.random()*0.75+0.25
  }));
  function core(){
    const ac=window.SV_ACCENT_RGB||'255,201,77';
    const g=ctx.createRadialGradient(cx,cy,0,cx,cy,30);
    g.addColorStop(0,'rgba('+ac+',.95)');
    g.addColorStop(.4,'rgba('+ac+',.4)');
    g.addColorStop(1,'rgba('+ac+',0)');
    ctx.fillStyle=g;
    ctx.beginPath();ctx.arc(cx,cy,30,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(255,235,190,.95)';
    ctx.beginPath();ctx.arc(cx,cy,2.6,0,Math.PI*2);ctx.fill();
  }
  function paint(){
    ctx.fillStyle='rgba(6,10,22,.10)';
    ctx.fillRect(0,0,W,H);
    for(const s of stars){
      s.a=(s.a+s.sp*.013)%(Math.PI*2);
      const x=cx+Math.cos(s.a)*s.r;
      const y=cy+Math.sin(s.a)*s.r*.62;
      ctx.fillStyle='rgba('+(s.c==='accent'?(window.SV_ACCENT_RGB||'255,201,77'):s.c)+','+s.o+')';
      ctx.beginPath();ctx.arc(x,y,s.s,0,Math.PI*2);ctx.fill();
    }
    core();
  }
  /* 初始静态帧：星点铺满，不产生拖尾 */
  ctx.fillStyle='#060A16';ctx.fillRect(0,0,W,H);
  for(const s of stars){
    const x=cx+Math.cos(s.a)*s.r;
    const y=cy+Math.sin(s.a)*s.r*.62;
    ctx.fillStyle='rgba('+s.c+','+s.o+')';
    ctx.beginPath();ctx.arc(x,y,s.s,0,Math.PI*2);ctx.fill();
  }
  core();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  astroAnimate=paint;
})();

/* ── 实时天气 · 侧边栏 ── */
const weatherBtn=document.getElementById('weatherBtn');
const weatherPop=document.getElementById('weatherPop');
const wpTemp=document.getElementById('wpTemp'),wpDesc=document.getElementById('wpDesc'),
  wpCity=document.getElementById('wpCity'),wpFeels=document.getElementById('wpFeels'),
  wpHum=document.getElementById('wpHum'),wpWind=document.getElementById('wpWind'),
  wpDir=document.getElementById('wpDir'),wpPress=document.getElementById('wpPress'),
  wpCloud=document.getElementById('wpCloud'),wpVis=document.getElementById('wpVis'),
  wpDay=document.getElementById('wpDay'),wpSunrise=document.getElementById('wpSunrise'),
  wpSunset=document.getElementById('wpSunset'),wpForecast=document.getElementById('wpForecast'),
  weatherNow=document.getElementById('weatherNow'),
  weatherCityShort=document.getElementById('weatherCityShort');
const DEFAULT_LOC={lat:32.06,lng:118.78,label:'南京（默认）'};
const LOC_TTL=6*60*60*1000;      /* 缓存坐标的可信时长 */
const WCACHE_TTL=30*60*1000;     /* 天气缓存可先渲染的时长 */
function readLocCache(){
  try{
    const lat=localStorage.getItem('sv-lat'),lng=localStorage.getItem('sv-lng');
    if(lat==null||lng==null) return null;
    return {lat:+lat,lng:+lng,at:+(localStorage.getItem('sv-loc-at')||0)};
  }catch(e){ return null; }
}
/* 同步初值：绝不等待，让天气请求立刻发出 */
function getInitialLoc(){
  const c=readLocCache();
  if(c) return {lat:c.lat,lng:c.lng,label:'当前位置',at:c.at,cached:true};
  return {lat:DEFAULT_LOC.lat,lng:DEFAULT_LOC.lng,label:DEFAULT_LOC.label,at:0,cached:false};
}
let locPromise=null;
/* 并行定位：低精度 + 3s 超时；失败后下次刷新可重试 */
function resolveLoc(){
  if(locPromise) return locPromise;
  locPromise=new Promise(res=>{
    if(!navigator.geolocation){ locPromise=null; return res(null); }
    navigator.geolocation.getCurrentPosition(
      p=>{
        const loc={lat:p.coords.latitude,lng:p.coords.longitude,label:'当前位置'};
        try{
          localStorage.setItem('sv-lat',loc.lat);
          localStorage.setItem('sv-lng',loc.lng);
          localStorage.setItem('sv-loc-at',String(Date.now()));
        }catch(e){}
        res(loc);
      },
      ()=>{ locPromise=null; res(null); },
      {enableHighAccuracy:false,timeout:3000,maximumAge:300000}
    );
  });
  return locPromise;
}
/* 星相等旧调用：缓存新鲜直接返回，否则等一次并行定位 */
async function locate(){
  const c=readLocCache();
  if(c&&Date.now()-c.at<LOC_TTL) return {lat:c.lat,lng:c.lng,label:'当前位置'};
  const loc=await resolveLoc();
  if(loc) return loc;
  if(c) return {lat:c.lat,lng:c.lng,label:'当前位置'};
  return DEFAULT_LOC;
}
const WMO={0:'晴',1:'基本晴',2:'少云',3:'多云',45:'雾',48:'雾凇',51:'毛毛雨',53:'毛毛雨',55:'毛毛雨',
  61:'小雨',63:'中雨',65:'大雨',66:'冻雨',67:'冻雨',71:'小雪',73:'中雪',75:'大雪',77:'霰',
  80:'阵雨',81:'阵雨',82:'强阵雨',85:'阵雪',86:'阵雪',95:'雷雨',96:'雷雨伴冰雹',99:'雷雨伴冰雹'};
const WIND_DIR=['北','东北','东','东南','南','西南','西','西北'];
const WD_WEEK=['周日','周一','周二','周三','周四','周五','周六'];
function fmtTime(iso){ /* ISO 本地时间 → HH:MM */
  try{ const d=new Date(iso); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); }
  catch(e){ return '--:--'; }
}
async function fetchWeather(loc){
  const u='https://api.open-meteo.com/v1/forecast?latitude='+loc.lat+'&longitude='+loc.lng+
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover,visibility'+
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,wind_speed_10m_max'+
    '&timezone=auto&forecast_days=5';
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),8000);
  try{
    const r=await fetch(u,{signal:ctrl.signal});
    clearTimeout(t);
    if(!r.ok) throw new Error('http '+r.status);
    const d=await r.json(),c=d.current;
    const wd=Math.round(c.wind_direction_10m/45)%8;
    const f=d.daily;
    const forecast=(f.time||[]).map((day,i)=>({
      date:day,
      desc:WMO[f.weather_code[i]]||'未知',
      max:Math.round(f.temperature_2m_max[i]),
      min:Math.round(f.temperature_2m_min[i]),
      rain:f.precipitation_probability_max?Math.round(f.precipitation_probability_max[i]):null,
      wind:f.wind_speed_10m_max?Math.round(f.wind_speed_10m_max[i]):null
    }));
    return {
      desc:WMO[c.weather_code]||'未知',
      temp:Math.round(c.temperature_2m),
      feels:Math.round(c.apparent_temperature),
      hum:Math.round(c.relative_humidity_2m),
      wind:c.wind_speed_10m.toFixed(1),
      dir:WIND_DIR[wd],
      press:Math.round(c.pressure_msl),
      cloud:Math.round(c.cloud_cover),
      vis:(c.visibility/1000).toFixed(1),
      sunrise:f.sunrise?fmtTime(f.sunrise[0]):'--:--',
      sunset:f.sunset?fmtTime(f.sunset[0]):'--:--',
      max:Math.round(f.temperature_2m_max[0]),
      min:Math.round(f.temperature_2m_min[0]),
      forecast:forecast
    };
  }catch(e){clearTimeout(t);throw e;}
}
const WCACHE_KEY='sv-weather-cache';
function readWeatherCache(){
  try{
    const j=JSON.parse(localStorage.getItem(WCACHE_KEY)||'null');
    if(!j||!j.w||!j.at||Date.now()-j.at>WCACHE_TTL) return null;
    return j;
  }catch(e){ return null; }
}
function writeWeatherCache(w,loc){
  try{
    localStorage.setItem(WCACHE_KEY,JSON.stringify({at:Date.now(),w:w,loc:{lat:loc.lat,lng:loc.lng,label:loc.label}}));
  }catch(e){}
}
function renderWeather(w,loc){
  if(weatherCityShort){
    const short=loc.label==='当前位置'?'当前位置':loc.label.replace(/（默认）$/,'');
    weatherCityShort.textContent=short+' ·';
  }
  wpTemp.textContent=w.temp+'°';
  wpDesc.textContent=w.desc;
  wpCity.textContent=loc.label;
  wpFeels.textContent=w.feels+'°';
  wpHum.textContent=w.hum+'%';
  wpWind.textContent=w.wind+' km/h';
  wpDir.textContent=w.dir;
  wpPress.textContent=w.press+' hPa';
  wpCloud.textContent=w.cloud+'%';
  wpVis.textContent=w.vis+' km';
  wpDay.textContent=w.min+' ~ '+w.max+'°';
  wpSunrise.textContent=w.sunrise;
  wpSunset.textContent=w.sunset;
  /* 顶栏天气：描述与温度拆成两个 span，手机端只留温度，桌面端保留完整信息 */
  weatherNow.textContent='';
  const wnDesc=document.createElement('span'); wnDesc.className='wn-desc'; wnDesc.textContent=w.desc;
  const wnTemp=document.createElement('span'); wnTemp.className='wn-temp'; wnTemp.textContent=w.temp+'°C';
  weatherNow.append(wnDesc,wnTemp);
  const today=new Date();
  wpForecast.innerHTML=w.forecast.map((f,i)=>{
    const d=new Date(f.date+'T00:00:00');
    const isToday=d.toDateString()===today.toDateString();
    const label=isToday?'今天':WD_WEEK[d.getDay()];
    return '<div class="fc-row"><span class="fc-d'+(isToday?' today':'')+'">'+label+
      '</span><span class="fc-w">'+f.desc+'</span><span class="fc-t">'+f.max+'° <small>'+f.min+'°</small></span>'+
      (f.rain!=null?'<span class="fc-p">雨 '+f.rain+'%</span>':'')+'</div>';
  }).join('');
}
let weatherSeq=0;
async function loadWeather(){
  const seq=++weatherSeq;
  weatherPop.classList.add('loading');

  /* 1) 0 延迟：30 分钟内的旧天气先顶上，避免首屏空白 */
  const cached=readWeatherCache();
  if(cached) renderWeather(cached.w,cached.loc);
  else { wpDesc.textContent='正在获取…'; wpCity.textContent='定位中…'; }

  /* 2) 定位与天气同时启动：天气先用缓存坐标/默认城市发出，不等定位 */
  const initial=getInitialLoc();
  const resolved=resolveLoc();
  let shownLoc=null;
  try{
    const w=await fetchWeather(initial);
    if(seq!==weatherSeq) return;
    renderWeather(w,initial);
    writeWeatherCache(w,initial);
    shownLoc=initial;
    weatherPop.classList.remove('loading');
  }catch(e){}

  /* 3) 定位回来（最多 3s）：约 25km 内视为同城，不重复拉天气；跨城才静默校正 */
  const loc=await resolved;
  if(seq!==weatherSeq) return;
  if(loc){
    const far=!shownLoc||Math.abs(loc.lat-shownLoc.lat)>0.25||Math.abs(loc.lng-shownLoc.lng)>0.25;
    if(far){
      try{
        const w=await fetchWeather(loc);
        if(seq!==weatherSeq) return;
        renderWeather(w,loc);
        writeWeatherCache(w,loc);
        shownLoc=loc;
      }catch(e){}
    }else{
      if(weatherCityShort) weatherCityShort.textContent='当前位置 ·';
      wpCity.textContent=loc.label;
    }
  }

  if(!shownLoc&&!cached){
    wpTemp.textContent='--°';
    wpDesc.textContent='获取失败';
    wpCity.textContent='点击右上角刷新重试';
  }
  weatherPop.classList.remove('loading');
}
function closeWeather(){
  weatherPop.classList.remove('on');
  weatherBtn.classList.remove('on');
  syncScrim();
}
function openWeather(){
  closeAstro();closeEngineMenu();openPanel(false);
  weatherPop.classList.add('on');
  weatherBtn.classList.add('on');
  syncScrim();
  loadWeather();
}
weatherBtn.addEventListener('click',e=>{
  e.stopPropagation();
  if(weatherPop.classList.contains('on')) closeWeather(); else openWeather();
});
document.getElementById('wpRefresh').addEventListener('click',e=>{
  e.stopPropagation();
  locPromise=null;   /* 手动刷新时重新定位 */
  loadWeather();
});
document.getElementById('wpClose').addEventListener('click',e=>{
  e.stopPropagation(); closeWeather();
});

/* ── 头顶星座推算 ── */
const CN_CONST={And:'仙女座',Ant:'唧筒座',Aps:'天燕座',Aql:'天鹰座',Aqr:'宝瓶座',Ara:'天坛座',
  Ari:'白羊座',Aur:'御夫座',Boo:'牧夫座',Cae:'雕具座',Cam:'鹿豹座',Cap:'摩羯座',Car:'船底座',
  Cas:'仙后座',Cen:'半人马座',Cep:'仙王座',Cet:'鲸鱼座',Cha:'蝘蜓座',Cir:'圆规座',
  CMa:'大犬座',CMi:'小犬座',Cnc:'巨蟹座',Col:'天鸽座',Com:'后发座',CrA:'南冕座',CrB:'北冕座',
  Crt:'巨爵座',Cru:'南十字座',Crv:'乌鸦座',CVn:'猎犬座',Cyg:'天鹅座',Del:'海豚座',Dor:'剑鱼座',
  Dra:'天龙座',Equ:'小马座',Eri:'波江座',For:'天炉座',Gem:'双子座',Gru:'天鹤座',Her:'武仙座',
  Hor:'时钟座',Hya:'长蛇座',Hyi:'水蛇座',Ind:'印第安座',Lac:'蝎虎座',Leo:'狮子座',Lep:'天兔座',
  Lib:'天秤座',LMi:'小狮座',Lup:'豺狼座',Lyn:'天猫座',Lyr:'天琴座',Men:'山案座',Mic:'显微镜座',
  Mon:'麒麟座',Mus:'苍蝇座',Nor:'矩尺座',Oct:'南极座',Oph:'蛇夫座',Ori:'猎户座',Pav:'孔雀座',
  Peg:'飞马座',Per:'英仙座',Phe:'凤凰座',Pic:'绘架座',PsA:'南鱼座',Psc:'双鱼座',Pup:'船尾座',
  Pyx:'罗盘座',Ret:'网罟座',Scl:'玉夫座',Sco:'天蝎座',Sct:'盾牌座',Ser:'巨蛇座',Sex:'六分仪座',
  Sge:'天箭座',Sgr:'人马座',Tau:'金牛座',Tel:'望远镜座',TrA:'南三角座',Tri:'三角座',Tuc:'杜鹃座',
  UMa:'大熊座',UMi:'小熊座',Vel:'船帆座',Vir:'室女座',Vol:'飞鱼座',Vul:'狐狸座'};
const astroZenith=document.getElementById('astroZenith');
const apLoc=document.getElementById('apLoc');
const apMoon=document.getElementById('apMoon');
const apPlanets=document.getElementById('apPlanets');
const apTip=document.getElementById('apTip');
const MOON_PHASES=[[0,'新月'],[45,'娥眉月'],[90,'上弦月'],[135,'盈凸月'],
  [180,'满月'],[225,'亏凸月'],[270,'下弦月'],[315,'残月']];
function moonName(angle){
  for(const [deg,nm] of MOON_PHASES){
    const lo=(deg-22.5+360)%360, hi=(deg+22.5)%360;
    if(lo<=hi){ if(angle>=lo&&angle<hi) return nm; }
    else{ if(angle>=lo||angle<hi) return nm; }
  }
  return '新月';
}
const PLANETS=[['水星','Mercury'],['金星','Venus'],['火星','Mars'],['木星','Jupiter'],
  ['土星','Saturn'],['天王星','Uranus'],['海王星','Neptune']];
let astroLibPromise=null;
function loadAstroLib(){
  if(window.Astronomy) return Promise.resolve(true);
  if(astroLibPromise) return astroLibPromise;
  /* 按需注入本地 vendor，避免首页同步加载近万行天文引擎。 */
  astroLibPromise=new Promise(res=>{
    const s=document.createElement('script');
    s.src='js/vendor/astronomy-engine.js';
    s.onload=()=>{ if(window.Astronomy) res(true); else { astroLibPromise=null; res(false); } };
    s.onerror=()=>{ astroLibPromise=null; res(false); };
    document.head.appendChild(s);
  });
  return astroLibPromise;
}
async function showZenith(){
  astroZenith.innerHTML='正在推算头顶星座…';
  apMoon.innerHTML='<i>计算中…</i>';
  apPlanets.innerHTML='<i>计算中…</i>';
  apTip.textContent='结合实时天气与月相，寻找无光污染的开阔地。';
  const loc=await locate();
  if(!window.Astronomy){
    const ok=await loadAstroLib();
    if(!ok){ astroZenith.innerHTML='星座推算暂不可用'; apMoon.innerHTML='<i>星库加载失败</i>'; return; }
  }
  try{
    const now=new Date();
    const obs=new Astronomy.Observer(loc.lat,loc.lng,0);
    apLoc.textContent=loc.label;
    /* 头顶星座：SiderealTime 返回 0–24 恒星时，Constellation 也按恒星时取 RA。
     * 经度（度）需先除以 15 换算成小时，不能与小时直接相加。 */
    const gast=Astronomy.SiderealTime(now);
    const lst=(gast+loc.lng/15+24)%24;
    const info=Astronomy.Constellation(lst,loc.lat);
    const zh=CN_CONST[info.symbol]||info.name;
    astroZenith.innerHTML='此刻头顶 · <b>'+zh+'</b>（'+info.name+'）';
    /* 今日月相 */
    const phase=Astronomy.MoonPhase(now);
    const illum=Astronomy.Illumination(Astronomy.Body.Moon,now).phase_fraction;
    apMoon.innerHTML='<div class="moon-ico"><svg width="30" height="30" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M240,138A88,88,0,0,1,118,16a8,8,0,0,0-10.73,10.16A71.68,71.68,0,0,1,96,72a72,72,0,0,0,120,120,71.68,71.68,0,0,1,45.84-11.27A8,8,0,0,0,240,138Z"/></svg></div>'+
      '<div class="moon-txt"><b>'+moonName(phase)+'</b><i>照明率 '+Math.round(illum*100)+'%</i></div>';
    /* 此刻可见行星（高度角 >0 在地平线上） */
    const vis=[];
    for(const [cn,en] of PLANETS){
      try{
        const eq=Astronomy.Equator(Astronomy.Body[en],now,obs,true,true);
        const hc=Astronomy.Horizon(now,obs,eq.ra,eq.dec,'normal');
        vis.push({cn:cn,alt:hc.altitude});
      }catch(e){}
    }
    vis.sort((a,b)=>b.alt-a.alt);
    apPlanets.innerHTML=vis.map(p=>
      '<div class="pl '+(p.alt>0?'on':'off')+'"><span class="pl-dot"></span><span class="pl-name">'+p.cn+'</span>'+
      '<span class="pl-alt">'+(p.alt>0?'+':'')+p.alt.toFixed(0)+'°</span></div>'
    ).join('')||'<i>暂无法计算</i>';
    /* 观星提示：结合实时天气云量（天气面板已加载时） */
    const cval=parseInt(document.getElementById('wpCloud').textContent);
    if(!isNaN(cval)){
      if(cval<25) apTip.innerHTML='云量 <b>'+cval+'%</b>，今夜适合观星。';
      else if(cval<60) apTip.innerHTML='云量 <b>'+cval+'%</b>，部分时段能看到星星。';
      else apTip.innerHTML='云量 <b>'+cval+'%</b>，观星条件一般。';
    }
  }catch(e){
    astroZenith.innerHTML='星座推算暂不可用';
    apMoon.innerHTML='<i>天文数据暂不可用</i>';
  }
}

/* ── 以图搜图（直接跳转识图工具站） ───────────────────── */
const risBtn=document.getElementById('risBtn');
risBtn.addEventListener('click',e=>{
  e.stopPropagation();
  closeAstro();closeWeather();closeEngineMenu();
  window.open('https://alejandrorioja.com/zh/tools/reverse-image-search/','_blank','noopener');
});
risBtn.addEventListener('mousedown',e=>e.preventDefault());

/* ── 工具入口：API 合集 / 二维码 / 工具箱 ─────────────── */
function bindToolBtn(id,path){
  const b=document.getElementById(id);
  if(!b) return;
  b.addEventListener('click',e=>{
    e.stopPropagation();
    closeAstro();closeWeather();closeEngineMenu();
    window.open(path,'_blank','noopener');
  });
  b.addEventListener('mousedown',e=>e.preventDefault());
}
bindToolBtn('apiBtn','apps/api-collect/index.html');
bindToolBtn('qrBtn','apps/qrcode/index.html');
bindToolBtn('toolBtn','apps/tools/index.html');
bindToolBtn('clockBtn','apps/clock/index.html');

/* ── 快捷栏磁贴：数据 · 渲染 · 分页 · 管理（每页一行 4 个） ── */
const PER_PAGE=4;
const DEFAULT_TILES=[
  {n:'Google',u:'https://www.google.com',k:'google',d:'google.com',svg:'<path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"/>'},
  {n:'哔哩哔哩',u:'https://www.bilibili.com',k:'bilibili',d:'bilibili.com',svg:'<path d="M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z"/>'},
  {n:'知乎',u:'https://www.zhihu.com',k:'zhihu',d:'zhihu.com',svg:'<path d="M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z"/>'},
  {n:'微博',u:'https://weibo.com',k:'weibo',d:'weibo.com',svg:'<path d="M224,88H175.4l8.47-46.57a8,8,0,0,0-15.74-2.86l-9,49.43H111.4l8.47-46.57a8,8,0,0,0-15.74-2.86L95.14,88H48a8,8,0,0,0,0,16H92.23L83.5,152H32a8,8,0,0,0,0,16H80.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,80,224a8,8,0,0,0,7.86-6.57l9-49.43H144.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,144,224a8,8,0,0,0,7.86-6.57l9-49.43H208a8,8,0,0,0,0-16H163.77l8.73-48H224a8,8,0,0,0,0-16Zm-76.5,64H99.77l8.73-48h47.73Z"/>'},
  {n:'抖音',u:'https://www.douyin.com',k:'douyin',d:'douyin.com',svg:'<path d="M210.3,56.34l-80-24A8,8,0,0,0,120,40V148.26A48,48,0,1,0,136,184V98.75l69.7,20.91A8,8,0,0,0,216,112V64A8,8,0,0,0,210.3,56.34ZM88,216a32,32,0,1,1,32-32A32,32,0,0,1,88,216ZM200,101.25l-64-19.2V50.75L200,70Z"/>'},
  {n:'GitHub',u:'https://github.com',k:'github',d:'github.com',svg:'<path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"/>'},
  {n:'邮箱',u:'https://mail.163.com',k:'mail',d:'mail.163.com',svg:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z"/>'},
  {n:'高德地图',u:'https://www.amap.com',k:'amap',d:'amap.com',svg:'<path d="M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z"/>'}
];
/* 快捷栏数据只允许 http(s) 链接和单个 <path> 图标。
 * 导入 JSON 与 localStorage 都经过这里，避免 javascript: 链接或内联 HTML 注入。 */
const TILE_URL_RE=/^https?:\/\//i;
const TILE_SVG_RE=/^\s*<path\s+d="([^"<>]*)"\s*\/?>\s*$/i;
function sanitizeTileSvg(svg){
  if(typeof svg!=='string') return null;
  const m=svg.match(TILE_SVG_RE);
  return m?'<path d="'+m[1]+'"/>':null;
}
function sanitizeTile(t){
  if(!t||typeof t!=='object') return null;
  const n=typeof t.n==='string'?t.n.trim().slice(0,40):'';
  let u=typeof t.u==='string'?t.u.trim():'';
  if(!n||u.length>2048||!TILE_URL_RE.test(u)) return null;
  if(u.indexOf('douuin')>-1) u=u.replace(/douuin/g,'douyin');
  let host='';
  try{ host=new URL(u).hostname.replace(/^www\./,''); }catch(e){ return null; }
  const d=typeof t.d==='string'?t.d.replace('douuin.com','douyin.com').trim().slice(0,80):host;
  return {
    n:n,
    u:u,
    k:typeof t.k==='string'?t.k.slice(0,32):null,
    svg:sanitizeTileSvg(t.svg),
    d:d||host
  };
}
function tileIconEl(t,baseClass,letterClass){
  const ico=document.createElement('span');
  ico.className=baseClass;
  const m=t.svg&&t.svg.match(TILE_SVG_RE);
  if(m){
    const NS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(NS,'svg');
    svg.setAttribute('width','16');
    svg.setAttribute('height','16');
    svg.setAttribute('viewBox','0 0 256 256');
    svg.setAttribute('fill','currentColor');
    svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS(NS,'path');
    path.setAttribute('d',m[1]);
    svg.appendChild(path);
    ico.appendChild(svg);
  }else{
    ico.classList.add(letterClass);
    ico.textContent=(t.n||'?').trim().charAt(0).toUpperCase();
  }
  return ico;
}
let tiles=loadTiles();
let curPage=0;
function loadTiles(){
  try{
    const raw=localStorage.getItem('sv-tiles');
    if(raw){
      const a=JSON.parse(raw);
      if(Array.isArray(a)&&a.length){
        /* 旧数据修复 + 清洗：丢弃非法协议、超长字段和可疑 SVG。 */
        const list=a.map(sanitizeTile).filter(Boolean);
        if(list.length){
          try{ localStorage.setItem('sv-tiles',JSON.stringify(list)); }catch(e){}
          return list;
        }
      }
    }
  }catch(e){}
  return DEFAULT_TILES.map(t=>({...t}));
}
function saveTiles(){ try{ localStorage.setItem('sv-tiles',JSON.stringify(tiles)); }catch(e){} }
function isTileHidden(){ return false; } /* 设置面板不再提供磁贴显隐开关，全部显示 */
function renderTiles(){
  const nav=document.getElementById('links');
  const vis=tiles.filter(t=>!isTileHidden(t));
  const pages=Math.max(1,Math.ceil(vis.length/PER_PAGE));
  if(curPage>=pages) curPage=pages-1;
  if(curPage<0) curPage=0;
  const pageTiles=vis.slice(curPage*PER_PAGE,(curPage+1)*PER_PAGE);
  nav.innerHTML='';
  pageTiles.forEach(t=>{
    const a=document.createElement('a');
    a.className='link'; a.href=t.u; a.target='_blank'; a.rel='noopener';
    if(t.k) a.dataset.k=t.k;
    const ico=tileIconEl(t,'ico','ico-letter');
    const b=document.createElement('b'); b.textContent=t.n;
    const i=document.createElement('i'); i.textContent=t.d||t.u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/.*$/,'');
    a.append(ico,b,i);
    nav.appendChild(a);
  });
  nav.classList.remove('tile-in'); void nav.offsetWidth; nav.classList.add('tile-in');
  renderDots(pages);
}
function renderDots(pages){
  const dots=document.getElementById('pageDots');
  dots.innerHTML='';
  for(let p=0;p<pages;p++){
    const b=document.createElement('button');
    b.type='button'; b.className='dot'+(p===curPage?' on':'');
    b.setAttribute('aria-label','第 '+(p+1)+' 页');
    b.addEventListener('click',()=>{curPage=p;renderTiles();});
    dots.appendChild(b);
  }
}
/* 快捷磁贴滚轮翻页（移入搜索历史下拉，鼠标悬停在磁贴区才响应） */
const sugTiles=document.getElementById('sugTiles');
let wheelLock=false;
sugTiles.addEventListener('wheel',e=>{
  const vis=tiles.filter(t=>!isTileHidden(t));
  const pages=Math.max(1,Math.ceil(vis.length/PER_PAGE));
  if(pages<=1) return;
  e.preventDefault();
  e.stopPropagation();
  if(wheelLock) return;
  wheelLock=true;
  setTimeout(()=>{wheelLock=false;},350);
  if(e.deltaY>0){ if(curPage<pages-1){curPage++;renderTiles();} }
  else{ if(curPage>0){curPage--;renderTiles();} }
},{passive:false});

/* 快捷磁贴触摸翻页（手机端替代滚轮）：磁贴区左右滑动切页 */
let tileTouchX=0, tileTouchY=0;
sugTiles.addEventListener('touchstart',e=>{
  if(e.touches.length!==1) return;
  tileTouchX=e.touches[0].clientX; tileTouchY=e.touches[0].clientY;
},{passive:true});
sugTiles.addEventListener('touchend',e=>{
  if(!e.changedTouches.length) return;
  const dx=e.changedTouches[0].clientX-tileTouchX;
  const dy=e.changedTouches[0].clientY-tileTouchY;
  if(Math.abs(dx)<36||Math.abs(dx)<Math.abs(dy)) return;
  const vis=tiles.filter(t=>!isTileHidden(t));
  const pages=Math.max(1,Math.ceil(vis.length/PER_PAGE));
  if(pages<=1) return;
  if(dx<0){ if(curPage<pages-1){curPage++;renderTiles();} }
  else{ if(curPage>0){curPage--;renderTiles();} }
},{passive:true});

/* ── 页面滚轮翻页：主页 ↔ 工具栏页（第二页） ────────────── */
const toolPage=document.getElementById('toolPage');
/* 记住离开工具栏时的界面状态：下次打开直接显示该页面 */
let pageIdx=localStorage.getItem('sv-toolpage')==='1'?1:0, pageLock=false;
if(pageIdx===1) toolPage.classList.add('on');
window.addEventListener('wheel',e=>{
  /* 交互占用时（搜索聚焦/引擎菜单/面板/卡片/磁贴区）不翻页 */
  if(document.activeElement===q || engineMenu.classList.contains('open')) return;
  if(isAnyCardOpen() || panel.classList.contains('on')) return;
  if(weatherPop.classList.contains('on')||astroPop.classList.contains('on')) return;
  if(e.target.closest&&e.target.closest('#sugTiles')) return;
  if(!e.deltaY) return;
  if(pageLock) return;
  if(pageIdx===0&&e.deltaY>0){
    pageIdx=1; toolPage.classList.add('on'); localStorage.setItem('sv-toolpage','1'); pageLock=true;
    setTimeout(()=>{pageLock=false;},650);
  }else if(pageIdx===1&&e.deltaY<0){
    pageIdx=0; toolPage.classList.remove('on'); localStorage.setItem('sv-toolpage','0'); pageLock=true;
    setTimeout(()=>{pageLock=false;},650);
  }
},{passive:false});

/* ── 触摸滑动翻页（手机端替代滚轮）：上滑进工具栏，下滑回星谷 ── */
let swipeX=0, swipeY=0;
document.addEventListener('touchstart',e=>{
  if(e.touches.length!==1) return;
  swipeX=e.touches[0].clientX; swipeY=e.touches[0].clientY;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!e.changedTouches.length) return;
  const dx=e.changedTouches[0].clientX-swipeX;
  const dy=e.changedTouches[0].clientY-swipeY;
  if(Math.abs(dy)<60||Math.abs(dy)<Math.abs(dx)*1.2) return;
  if(document.activeElement===q || engineMenu.classList.contains('open')) return;
  if(isAnyCardOpen() || panel.classList.contains('on')) return;
  if(weatherPop.classList.contains('on')||astroPop.classList.contains('on')) return;
  if(e.target.closest&&e.target.closest('#sugTiles,.sug-history,.panel,.about-pop,.tile-mgr,.tile-add')) return;
  if(pageLock) return;
  if(pageIdx===0&&dy<0){
    pageIdx=1; toolPage.classList.add('on'); localStorage.setItem('sv-toolpage','1'); pageLock=true;
    setTimeout(()=>{pageLock=false;},650);
  }else if(pageIdx===1&&dy>0){
    pageIdx=0; toolPage.classList.remove('on'); localStorage.setItem('sv-toolpage','0'); pageLock=true;
    setTimeout(()=>{pageLock=false;},650);
  }
},{passive:true});

/* ── 工具页星点层：36 颗随机星，尺寸/亮度/闪烁周期各异 ── */
const tpStars=document.getElementById('tpStars');
if(tpStars){
  let h='';
  for(let i=0;i<36;i++){
    const x=(Math.random()*100).toFixed(2),y=(Math.random()*100).toFixed(2);
    const sz=(Math.random()*1.6+.7).toFixed(1);
    const o=(Math.random()*.45+.25).toFixed(2);
    const d=(Math.random()*3.5+2).toFixed(1);
    h+='<i style="left:'+x+'%;top:'+y+'%;width:'+sz+'px;height:'+sz+'px;--o:'+o+';--d:'+d+'s"></i>';
  }
  tpStars.innerHTML=h;
}
/* ── 星核启动反馈：点击星核一圈星芒炸开（不影响原入口动作） ── */
const tpBtns=[...document.querySelectorAll('.tp-btn')];
tpBtns.forEach(b=>{
  b.addEventListener('click',()=>{
    b.classList.remove('launch');void b.offsetWidth;b.classList.add('launch');
    setTimeout(()=>b.classList.remove('launch'),600);
  });
});

/* 管理 · 排序 */
const tileMgr=document.getElementById('tileMgr');
const tileList=document.getElementById('tileList');
function openTileMgr(){ renderTileList(); tileMgr.hidden=false; syncCardScrim(); }
function closeTileMgr(){ tileMgr.hidden=true; syncCardScrim(); }
document.getElementById('sortTileBtn').addEventListener('click',e=>{e.stopPropagation();openTileMgr();});
document.getElementById('tileMgrClose').addEventListener('click',closeTileMgr);
document.getElementById('tileMgrDone').addEventListener('click',()=>{closeTileMgr();showToast('快捷栏顺序已保存');});
/* ── 快捷栏备份：导出 / 导入 JSON ── */
const tileExportBtn=document.getElementById('tileExport');
const tileImportBtn=document.getElementById('tileImport');
const tileImportFile=document.getElementById('tileImportFile');
function pad2(n){return (n<10?'0':'')+n;}
tileExportBtn.addEventListener('click',()=>{
  const d=new Date();
  const fname='starvalley-tiles-'+d.getFullYear()+pad2(d.getMonth()+1)+pad2(d.getDate())+'.json';
  const blob=new Blob([JSON.stringify(tiles,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=fname;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  showToast('已导出 '+tiles.length+' 个快捷链接');
});
tileImportBtn.addEventListener('click',()=>tileImportFile.click());
tileImportFile.addEventListener('change',()=>{
  const f=tileImportFile.files[0];
  tileImportFile.value='';
  if(!f) return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const a=JSON.parse(reader.result);
      if(!Array.isArray(a)) throw new Error('bad-array');
      const source=a.slice(0,500);
      const list=source.map(sanitizeTile).filter(Boolean);
      if(!list.length) throw new Error('no-valid-item');
      tiles=list;
      saveTiles();
      renderTiles();
      renderTileList();
      const skipped=a.length-list.length;
      showToast('已导入 '+list.length+' 个快捷链接'+(skipped>0?'，已忽略 '+skipped+' 个无效条目':''));
    }catch(e){
      showToast('导入失败：文件格式不正确',true);
    }
  };
  reader.readAsText(f);
});
function renderTileList(){
  tileList.innerHTML='';
  tiles.forEach((t,idx)=>{
    const row=document.createElement('div');
    row.className='tm-row';
    const ico=tileIconEl(t,'tm-ico','ico-letter');
    const meta=document.createElement('div');
    meta.className='tm-meta';
    const b=document.createElement('b'); b.textContent=t.n;
    const i=document.createElement('i'); i.textContent=t.d||'';
    meta.append(b,i);
    const btns=document.createElement('div');
    btns.className='tm-btns';
    const mk=function(sym,title,dir){
      const btn=document.createElement('button');
      btn.type='button'; btn.title=title; btn.className='tm-mv';
      btn.innerHTML='<svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="'+sym+'"/></svg>';
      btn.addEventListener('click',()=>moveTile(idx,dir));
      return btn;
    };
    const up=mk('M128,200a8,8,0,0,1-5.66-2.34l-80-80A8,8,0,0,1,53.66,101l80,80a8,8,0,0,1,0,11.32A8,8,0,0,1,128,200ZM53.66,58.34l80,80a8,8,0,0,0,11.32-11.32l-80-80a8,8,0,0,0-11.32,11.32Z','上移',-1);
    const dn=mk('M128,56a8,8,0,0,1,5.66,2.34l80,80a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32A8,8,0,0,1,128,56Zm74.34,141.66-80-80a8,8,0,0,0-11.32,11.32l80,80a8,8,0,0,0,11.32-11.32Z','下移',1);
    if(idx===0) up.disabled=true;
    if(idx===tiles.length-1) dn.disabled=true;
    btns.append(up,dn);
    row.append(ico,meta,btns);
    tileList.appendChild(row);
  });
}
function moveTile(idx,dir){
  const j=idx+dir;
  if(j<0||j>=tiles.length) return;
  [tiles[idx],tiles[j]]=[tiles[j],tiles[idx]];
  saveTiles();
  renderTileList();
  renderTiles();
}

/* 管理 · 添加 */
const tileAdd=document.getElementById('tileAdd');
const addName=document.getElementById('addName');
const addUrl=document.getElementById('addUrl');
const addHint=document.getElementById('addHint');
function openTileAdd(){ tileAdd.hidden=false; syncCardScrim(); addName.focus(); }
function closeTileAdd(){ tileAdd.hidden=true; syncCardScrim(); }
document.getElementById('addTileBtn').addEventListener('click',e=>{e.stopPropagation();openTileAdd();});
document.getElementById('tileAddClose').addEventListener('click',closeTileAdd);
document.getElementById('tileAddGo').addEventListener('click',()=>{
  const n=addName.value.trim();
  const u=addUrl.value.trim();
  const tile=sanitizeTile({n:n,u:u});
  if(!tile){
    addHint.textContent='请填写名称，且网址需为有效的 http(s) 地址';
    addHint.classList.add('err');
    return;
  }
  tiles.push(tile);
  saveTiles();
  addName.value=''; addUrl.value=''; addHint.classList.remove('err');
  addHint.textContent='网址需以 https:// 或 http:// 开头';
  closeTileAdd();
  renderTiles();
  showToast('已添加 '+tile.n);
});
document.addEventListener('click',e=>{
  if(!tileMgr.hidden&&!tileMgr.contains(e.target)&&!document.getElementById('sortTileBtn').contains(e.target)) closeTileMgr();
  if(!tileAdd.hidden&&!tileAdd.contains(e.target)&&!document.getElementById('addTileBtn').contains(e.target)) closeTileAdd();
});

/* ── 关于卡片（工具栏"关于"按钮打开 · 单卡片上下两块） ─────── */
const aboutPop=document.getElementById('aboutPop');
const aboutPagesEl=document.getElementById('aboutPages');
const aboutDotsEl=document.getElementById('aboutDots');
const AB_PAGES=[
  '<p><b>StarValley</b> 是一扇属于你的星夜入口 —— 一个轻量、可自定义的浏览器起始页。<br>每次打开新标签页，山谷、星光与时间都在这里等你。</p>'
  +'<div class="ab-kv"><span><b>定位</b>个人起始页 / 新标签页替代</span>'
  +'<span><b>形态</b>纯前端 · 无后端 · 静态部署</span>'
  +'<span><b>风格</b>暗夜山谷 · 星辉金 · 呼吸感动效</span></div>',
  '<p>核心功能一览：</p>'
  +'<div class="ab-kv"><span><b>搜索</b>Bing / 百度 / 360 一键切换，按 / 快速聚焦</span>'
  +'<span><b>快捷栏</b>磁贴增删排序，滚轮翻页，页点导航</span>'
  +'<span><b>天气</b>自动定位 · 实时气温与体感</span>'
  +'<span><b>星相</b>推算此刻头顶星座，一键进入实时星图</span>'
  +'<span><b>壁纸</b>内置壁纸 + 自定义图片 API 每日随机</span>'
  +'<span><b>以图搜图</b>底栏直达识图工具站</span></div>',
  '<p>技术栈与隐私：</p>'
  +'<div class="ab-kv"><span><b>前端</b>原生 HTML / CSS / JS</span>'
  +'<span><b>天文</b>astronomy-engine 星座推算</span>'
  +'<span><b>天气</b>Open-Meteo 免费接口（无需 Key）</span>'
  +'<span><b>存储</b>偏好与设置仅保存在本地浏览器 localStorage</span>'
  +'<span><b>定位</b>仅用于天气与星座推算，可拒绝</span>'
  +'<span><b>网络</b>天气与二维码解析会按需请求第三方服务</span></div>',
  '<p><b>版本</b> v1.0 · 星辉金</p>'
  +'<div class="ab-kv"><span><b>致谢</b>Pixi.js · astronomy-engine</span>'
  +'<span><b>声明</b>偏好仅存本地；天气与二维码解析会访问第三方服务</span></div>'
];
let abPage=0;
function renderAbout(){
  aboutPagesEl.innerHTML='<div class="ab-page">'+AB_PAGES[abPage]+'</div>';
  aboutDotsEl.innerHTML='';
  AB_PAGES.forEach((_,i)=>{
    const b=document.createElement('button');
    b.type='button'; b.className='dot'+(i===abPage?' on':'');
    b.setAttribute('aria-label','第 '+(i+1)+' 页');
    b.addEventListener('click',()=>{abPage=i;renderAbout();});
    aboutDotsEl.appendChild(b);
  });
}
let aboutWheelLock=false;
aboutPagesEl.addEventListener('wheel',e=>{
  if(AB_PAGES.length<=1) return;
  e.preventDefault();
  if(aboutWheelLock) return;
  aboutWheelLock=true;
  setTimeout(()=>{aboutWheelLock=false;},350);
  if(e.deltaY>0){ if(abPage<AB_PAGES.length-1){abPage++;renderAbout();} }
  else{ if(abPage>0){abPage--;renderAbout();} }
},{passive:false});
function openAbout(){
  closeAstro();closeWeather();closeEngineMenu();closeTileMgr();closeTileAdd();
  aboutPop.classList.add('open');
  syncCardScrim();
}
function closeAbout(){
  aboutPop.classList.remove('open');
  syncCardScrim();
}
document.getElementById('aboutClose').addEventListener('click',closeAbout);
document.getElementById('aboutBtn').addEventListener('click',openAbout);
document.addEventListener('click',e=>{
  if(aboutPop.classList.contains('open')&&!aboutPop.contains(e.target)
     &&!document.getElementById('aboutBtn').contains(e.target)) closeAbout();
});
renderAbout();

renderTiles();

/* ── 页面加载：自动获取定位与实时天气 ──────────────────── */
loadWeather();

/* ── 首次进入欢迎弹窗（仅首次显示，只可通过按钮关闭，点击空白不关闭） ──
 * 持久化双通道：localStorage + cookie 兜底。个别浏览器（无痕模式 / 关闭即清
 * 站点数据 / 起始页存储被隔离）可能只清其中一种，双通道可尽量保证“确认过”
 * 不会每次启动都丢失；任何存储异常都不影响弹窗正常关闭。 */
(function(){
  const KEY='sv-welcomed';
  const pop=document.getElementById('welcomePop');
  const go=document.getElementById('welcomeGo');
  if(!pop||!go) return;
  function readFlag(){
    try{ if(localStorage.getItem(KEY)) return true; }catch(e){}
    try{ if(document.cookie.indexOf(KEY+'=1')>-1) return true; }catch(e){}
    return false;
  }
  function writeFlag(){
    try{ localStorage.setItem(KEY,'1'); }catch(e){}
    try{ document.cookie=KEY+'=1;max-age=31536000;path=/'; }catch(e){}
  }
  if(readFlag()) return;
  pop.hidden=false;
  requestAnimationFrame(()=>requestAnimationFrame(()=>pop.classList.add('on')));
  go.addEventListener('click',()=>{
    writeFlag();
    pop.classList.remove('on');
    setTimeout(()=>{ pop.hidden=true; },520);
  });
})();

/* 启动时若极简开启：立即应用（此时全部模块与常量已就绪） */
(function bootMinimal(){
  if(minimalOn()) applyMinimal(true);
})();
