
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
  if(h<5) return '夜深了呀，毛毛早点休息，做个好梦～';
  if(h<6) return '凌晨好～毛茸茸的新一天悄悄开始啦';
  if(h<9) return '早安呀～阳光洒下来，尾巴尖都在发光～';
  if(h<11) return '上午好呀～毛茸茸的一天，元气满满！';
  if(h<13) return '中午好呀～该吃点好吃的，给毛毛补补能量～';
  if(h<18) return '下午好呀～阳光暖暖的，今天也要加油哦～';
  if(h<22) return '晚上好呀～星星出来了，毛茸茸的夜晚开始啦～';
  return '夜深了呀～早点休息，做个毛茸茸的好梦～';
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
const searchForm=document.getElementById('searchForm');
const ENGINES={
  bing:{label:'Bing',url:'https://www.bing.com/search?q='},
  baidu:{label:'百度',url:'https://www.baidu.com/s?wd='},
  so:{label:'360',url:'https://www.so.com/s?q='}
};
const engineBtn=document.getElementById('engineBtn');
const engineMenu=document.getElementById('engineMenu');
const engineLabel=document.getElementById('engineLabel');
let engineKey=localStorage.getItem('fv-engine')||'baidu';
if(!ENGINES[engineKey]) engineKey='baidu';
function setEngine(k){
  engineKey=k;
  engineLabel.textContent=ENGINES[k].label;
  engineMenu.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.e===k));
  localStorage.setItem('fv-engine',k);
}
function closeEngineMenu(){
  engineMenu.classList.remove('open');
  engineBtn.classList.remove('open');
  engineBtn.setAttribute('aria-expanded','false');
}
engineBtn.addEventListener('click',e=>{
  e.stopPropagation();
  const open=engineMenu.classList.toggle('open');
  engineBtn.classList.toggle('open',open);
  engineBtn.setAttribute('aria-expanded',String(open));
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
}
searchForm.addEventListener('submit',e=>{e.preventDefault();doSearch(q.value);});
q.addEventListener('focus',()=>{searchBox.classList.add('focused');document.body.classList.add('focus-mode');});
q.addEventListener('blur',()=>setTimeout(()=>{searchBox.classList.remove('focused');document.body.classList.remove('focus-mode');},120));
document.getElementById('suggest').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; doSearch(b.dataset.q);
});
document.addEventListener('keydown',e=>{
  if(e.key==='/' && document.activeElement!==q && !e.metaKey && !e.ctrlKey && !e.altKey){
    e.preventDefault(); q.focus();
  }
});

/* ── 设置面板 ── */
const panel=document.getElementById('panel');
const scrim=document.getElementById('scrim');
function openPanel(v){
  panel.classList.toggle('on',v); scrim.classList.toggle('on',v);
  document.body.style.overflow=v?'hidden':'';
}
document.getElementById('openPanel').onclick=()=>openPanel(true);
document.getElementById('closePanel').onclick=()=>openPanel(false);
scrim.onclick=()=>openPanel(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAstro();closeWeather();closeEngineMenu();openPanel(false);}});

/* ── 壁纸切换 ── */
const bgImg=document.getElementById('bgImg');
const wallGrid=document.getElementById('wallGrid');
const savedWall=localStorage.getItem('fv-wall');
if(savedWall){ setWall(savedWall,true); } else { loadFurryBg(); }
function crossfadeWall(url,instant){
  if(!instant) bgImg.classList.add('switching');
  bgImg.style.opacity=0;
  setTimeout(()=>{
    bgImg.src=url;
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
  wallGrid.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.wall===name));
  localStorage.setItem('fv-wall',name);
}
wallGrid.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; setWall(b.dataset.wall);
});

/* ── 主题色 ── */
const swatches=document.getElementById('swatches');
const savedAccent=localStorage.getItem('fv-accent');
if(savedAccent) setAccent(savedAccent,true);
function setAccent(c,silent){
  if(!silent && c===getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()) return;
  document.documentElement.style.setProperty('--accent',c);
  swatches.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));
  localStorage.setItem('fv-accent',c);
}
swatches.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; setAccent(b.dataset.c);
});

/* ── 快捷链接开关 ── */
const toggles=document.getElementById('toggles');
function applyLinks(){
  document.querySelectorAll('.toggle[data-k]').forEach(t=>{
    const on=t.classList.contains('on');
    t.setAttribute('aria-checked',on);
    document.querySelector('.link[data-k="'+t.dataset.k+'"]').classList.toggle('hidden',!on);
  });
}
toggles.addEventListener('click',e=>{
  const t=e.target.closest('.toggle'); if(!t) return;
  t.classList.toggle('on'); applyLinks();
});
applyLinks();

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
    {id:"panel", label:"设置面板", go:async()=>{openPanel(true);}},
    {id:"aurora",label:"切换壁纸 · 极光之夜", go:async()=>{setWall('wall-aurora.jpg');setAccent('#7FE8C4');}}
  ],
  reset:async()=>{
    openPanel(false);
    document.getElementById('q').blur();
    searchBox.classList.remove('focused');
    document.body.style.overflow='';
  }
};

/* ── 自定义壁纸 API ── */
const apiInput=document.getElementById('apiInput');
const apiToggle=document.getElementById('apiToggle');
const floatingWall=document.getElementById('floatingWall');
const toastEl=document.getElementById('toast');
let toastTimer=null;

function apiEnabled(){ return localStorage.getItem('fv-api-on')==='1'; }
function setApiEnabled(on){
  localStorage.setItem('fv-api-on',on?'1':'0');
  apiToggle.classList.toggle('on',on);
  apiToggle.setAttribute('aria-checked',on);
  floatingWall.classList.toggle('show',on);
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
function loadImg(url){
  return new Promise((resolve,reject)=>{
    const im=new Image();
    im.onload=()=>resolve(url);
    im.onerror=()=>reject(new Error('image load failed'));
    im.src=url;
  });
}
function setBgFromUrl(url){ crossfadeWall(url); }
async function loadWallFromApi(){
  const api=(localStorage.getItem('fv-api')||'').trim();
  if(!api){ showToast('请先在设置中填写 API 地址',true); return; }
  floatingWall.classList.add('loading');
  try{
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),12000);
    let res;
    try{
      res=await fetch(api,{mode:'cors',signal:ctrl.signal});
    }catch(e){
      clearTimeout(timer);
      /* CORS / 网络失败：直接当图片直链加载 */
      await loadImg(api);
      setBgFromUrl(api);
      showToast('壁纸已更新');
      return;
    }
    clearTimeout(timer);
    const ct=(res.headers.get('content-type')||'').toLowerCase();
    if(res.ok){
      if(ct.includes('json')){
        const data=await res.json();
        const url=findImageUrl(data);
        if(!url) throw new Error('JSON 中未找到图片地址');
        await loadImg(url);
        setBgFromUrl(url);
        showToast('壁纸已更新');
      }else if(ct.startsWith('image/')){
        const blob=await res.blob();
        setBgFromUrl(URL.createObjectURL(blob));
        showToast('壁纸已更新');
      }else{
        /* 未知类型：当作图片直链试一次 */
        await loadImg(api);
        setBgFromUrl(api);
        showToast('壁纸已更新');
      }
    }else{
      await loadImg(api);
      setBgFromUrl(api);
      showToast('壁纸已更新');
    }
  }catch(e){
    try{
      await loadImg(api);
      setBgFromUrl(api);
      showToast('壁纸已更新');
    }catch(e2){
      showToast('壁纸加载失败，请检查 API 地址',true);
    }
  }finally{
    floatingWall.classList.remove('loading');
  }
}

/* 初始化与事件 */
apiInput.value=localStorage.getItem('fv-api')||'';
apiInput.addEventListener('input',()=>localStorage.setItem('fv-api',apiInput.value.trim()));
apiToggle.addEventListener('click',()=>{
  if(!apiToggle.classList.contains('on') && !(localStorage.getItem('fv-api')||'').trim()){
    showToast('请先填写 API 地址',true);
    return;
  }
  setApiEnabled(!apiToggle.classList.contains('on'));
});
floatingWall.addEventListener('click',loadWallFromApi);

/* ── Furry.ist 毛茸茸壁纸 ── */
async function loadFurryBg(){
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),10000);
  try{
    const r=await fetch('https://api.furry.ist/furry-img/?format=json&mode=large',{signal:ctrl.signal});
    clearTimeout(t);
    if(!r.ok) throw new Error('http '+r.status);
    const j=await r.json();
    if(j&&j.url){ setBgFromUrl(j.url); return true; }
  }catch(e){
    clearTimeout(t);
  }
  setBgFromUrl('assets/hero.jpg');
  return false;
}
setApiEnabled(apiEnabled());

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
  astroPop.classList.remove('open');
  astroBtn.classList.remove('on');
  astroRunning=false;
  if(astroRaf) cancelAnimationFrame(astroRaf);
}
astroBtn.addEventListener('click',e=>{
  e.stopPropagation();
  const willOpen=!astroPop.classList.contains('open');
  astroPop.classList.toggle('open',willOpen);
  astroBtn.classList.toggle('on',willOpen);
  if(willOpen){ closeWeather(); startAstro(); showZenith(); }
  else closeAstro();
});
document.addEventListener('click',e=>{
  if(astroPop.classList.contains('open')&&!astroPop.contains(e.target)&&!astroBtn.contains(e.target)) closeAstro();
  if(weatherPop.classList.contains('open')&&!weatherPop.contains(e.target)&&!weatherBtn.contains(e.target)) closeWeather();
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
    c:Math.random()<0.12?'255,201,77':'236,240,248',
    o:Math.random()*0.75+0.25
  }));
  function core(){
    const g=ctx.createRadialGradient(cx,cy,0,cx,cy,30);
    g.addColorStop(0,'rgba(255,201,77,.95)');
    g.addColorStop(.4,'rgba(255,201,77,.4)');
    g.addColorStop(1,'rgba(255,201,77,0)');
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
      ctx.fillStyle='rgba('+s.c+','+s.o+')';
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

/* ── 实时天气 ── */
const weatherBtn=document.getElementById('weatherBtn');
const weatherPop=document.getElementById('weatherPop');
const wpTemp=document.getElementById('wpTemp'),wpDesc=document.getElementById('wpDesc'),
  wpCity=document.getElementById('wpCity'),wpFeels=document.getElementById('wpFeels'),
  wpHum=document.getElementById('wpHum'),wpWind=document.getElementById('wpWind'),
  wpDay=document.getElementById('wpDay'),weatherNow=document.getElementById('weatherNow');
const DEFAULT_LOC={lat:32.06,lng:118.78,label:'南京（默认）'};
function getStoredLoc(){
  const lat=localStorage.getItem('fv-lat'),lng=localStorage.getItem('fv-lng');
  if(lat!=null&&lng!=null) return {lat:+lat,lng:+lng,label:'当前位置'};
  return null;
}
function locate(){
  return new Promise(res=>{
    const stored=getStoredLoc();
    if(stored) return res(stored);
    if(!navigator.geolocation) return res(DEFAULT_LOC);
    navigator.geolocation.getCurrentPosition(
      p=>{
        const loc={lat:p.coords.latitude,lng:p.coords.longitude,label:'当前位置'};
        localStorage.setItem('fv-lat',loc.lat);localStorage.setItem('fv-lng',loc.lng);
        res(loc);
      },
      ()=>{res(DEFAULT_LOC);},
      {timeout:8000,maximumAge:600000}
    );
  });
}
const WMO={0:'晴',1:'基本晴',2:'少云',3:'多云',45:'雾',48:'雾凇',51:'毛毛雨',53:'毛毛雨',55:'毛毛雨',
  61:'小雨',63:'中雨',65:'大雨',66:'冻雨',67:'冻雨',71:'小雪',73:'中雪',75:'大雪',77:'霰',
  80:'阵雨',81:'阵雨',82:'强阵雨',85:'阵雪',86:'阵雪',95:'雷雨',96:'雷雨伴冰雹',99:'雷雨伴冰雹'};
async function fetchWeather(loc){
  const u='https://api.open-meteo.com/v1/forecast?latitude='+loc.lat+'&longitude='+loc.lng+
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m'+
    '&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1';
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),12000);
  try{
    const r=await fetch(u,{signal:ctrl.signal});
    clearTimeout(t);
    if(!r.ok) throw new Error('http '+r.status);
    const d=await r.json(),c=d.current;
    return {
      desc:WMO[c.weather_code]||'未知',
      temp:Math.round(c.temperature_2m),
      feels:Math.round(c.apparent_temperature),
      hum:Math.round(c.relative_humidity_2m),
      wind:c.wind_speed_10m.toFixed(1),
      max:Math.round(d.daily.temperature_2m_max[0]),
      min:Math.round(d.daily.temperature_2m_min[0])
    };
  }catch(e){clearTimeout(t);throw e;}
}
async function loadWeather(){
  weatherPop.classList.add('loading');
  wpDesc.textContent='正在获取…';wpCity.textContent='定位中…';
  try{
    const loc=await locate();
    const w=await fetchWeather(loc);
    wpTemp.textContent=w.temp+'°';
    wpDesc.textContent=w.desc;
    wpCity.textContent=loc.label;
    wpFeels.textContent=w.feels+'°';
    wpHum.textContent=w.hum+'%';
    wpWind.textContent=w.wind+' km/h';
    wpDay.textContent=w.min+' ~ '+w.max+'°';
    weatherNow.textContent=w.desc+' '+w.temp+'°C';
  }catch(e){
    wpTemp.textContent='--°';
    wpDesc.textContent='获取失败';
    wpCity.textContent='点击右上角刷新重试';
  }
  weatherPop.classList.remove('loading');
}
function closeWeather(){
  weatherPop.classList.remove('open');
  weatherBtn.classList.remove('on');
}
function openWeather(){
  closeAstro();
  weatherPop.classList.add('open');
  weatherBtn.classList.add('on');
  loadWeather();
}
weatherBtn.addEventListener('click',e=>{
  e.stopPropagation();
  if(weatherPop.classList.contains('open')) closeWeather(); else openWeather();
});
document.getElementById('wpRefresh').addEventListener('click',e=>{
  e.stopPropagation();
  loadWeather();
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
function loadAstroLib(){
  return new Promise(res=>{
    if(window.Astronomy) return res(true);
    const s=document.createElement('script');
    s.src='https://unpkg.com/astronomy-engine/astronomy.browser.js';
    s.onload=()=>res(true);
    s.onerror=()=>res(false);
    document.head.appendChild(s);
  });
}
async function showZenith(){
  astroZenith.innerHTML='正在推算头顶星座…';
  const loc=await locate();
  if(!window.Astronomy){
    const ok=await loadAstroLib();
    if(!ok){ astroZenith.innerHTML='星座推算暂不可用'; return; }
  }
  try{
    const gmst=Astronomy.SiderealTime(new Date());
    let ra=(gmst+loc.lng)%360; if(ra<0) ra+=360;
    const info=Astronomy.Constellation(ra,loc.lat);
    const zh=CN_CONST[info.symbol]||info.name;
    astroZenith.innerHTML='此刻头顶 · <b>'+zh+'</b>（'+info.name+'）<span class="muted">· '+loc.label+'</span>';
  }catch(e){
    astroZenith.innerHTML='星座推算暂不可用';
  }
}
