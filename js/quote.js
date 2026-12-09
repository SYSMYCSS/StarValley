/* ══════════════════════════════════════════════════════════════════
   StarValley · 一言名言栏
   位置：搜索框下缘 → 视口底部的中点（JS 按布局实时计算）
   内容：一言 API 全分类随机；格式：
         「 居左上角、正文居中、」居右下角（对角包裹）
         —— 作者「来源」（from_who 为空时只显示「来源」）
   交互：点击名言换一条；首次加载失败时用本地兜底句，避免空栏
   ══════════════════════════════════════════════════════════════════ */
(function(){
  const quote=document.getElementById('quote');
  if(!quote) return;
  const API='https://v1.hitokoto.cn/';
  const FALLBACK={
    hitokoto:'朝星空直接伸出手去，你永远只会觉得星星遥不可及，不是吗？',
    from_who:'Monika',from:'Doki Doki Literature Club Plus!'
  };
  let busy=false,loaded=false;

  /* 精确定位：搜索框下缘到视口底部 50% 处，上下限保护（不贴框、不落提示条区） */
  function layout(){
    const sb=document.getElementById('searchBox');
    if(!sb) return;
    const r=sb.getBoundingClientRect();
    const vh=window.innerHeight;
    const mid=r.bottom+(vh-r.bottom)/2;
    const top=Math.max(r.bottom+50,Math.min(mid,vh-130));
    quote.style.top=Math.round(top)+'px';
  }

  function render(d){
    const main=document.createElement('p');
    main.className='q-main';
    //const open=document.createElement('span');open.className='q-open';open.textContent='「';
    const body=document.createElement('span');body.className='q-body';body.textContent=d.hitokoto;
    //const close=document.createElement('span');close.className='q-close';close.textContent='」';
    main.append(body);
    quote.textContent='';
    quote.appendChild(main);
    const who=d.from_who||'',src=d.from||'';
    /* 只在有署名/出处时输出作者行，避免出现孤零零的「——」 */
    if(who||src){
      const by=document.createElement('p');
      by.className='q-by';
      by.append(document.createTextNode('—— '));
      if(who){const b=document.createElement('b');b.textContent=who;by.appendChild(b);}
      else{by.append(document.createTextNode(src));}
      // by.append(document.createTextNode('「'+src+'」'));
      quote.appendChild(by);
    }
    quote.classList.remove('swap');void quote.offsetWidth;quote.classList.add('swap');
  }

  async function next(){
    if(busy) return;
    busy=true;
    try{
      const ctrl=new AbortController();
      const timer=setTimeout(()=>ctrl.abort(),8000);
      try{
        const res=await fetch(API,{signal:ctrl.signal});
        if(!res.ok) throw new Error('HTTP '+res.status);
        const d=await res.json();
        if(!d||typeof d.hitokoto!=='string'||!d.hitokoto) throw new Error('bad payload');
        loaded=true;
        render(d);
      }finally{clearTimeout(timer);}
    }catch(err){
      if(!loaded) render(FALLBACK);
    }finally{busy=false;}
  }

  layout();
  window.addEventListener('resize',layout);
  window.addEventListener('orientationchange',layout);
  quote.addEventListener('click',next);
  next();
})();
