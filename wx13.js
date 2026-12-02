/* wx13: visor de CV lateral (vista dividida) en la lista de candidatos */
(function(){
  if(window.__wx13) return; window.__wx13=1;
  var open=false, cur=null, LS='wx13-w';
  function css(){
    if(document.getElementById('wx13-css')) return;
    var s=document.createElement('style'); s.id='wx13-css';
    s.textContent=
    'body.wx13-on{padding-right:var(--wx13w,46vw)!important;transition:padding .18s ease}'+
    '#wx13{position:fixed;top:0;right:0;bottom:0;width:var(--wx13w,46vw);z-index:9990;display:none;flex-direction:column;background:#fff;color:#0f172a;border-left:1px solid #d6dbe6;box-shadow:-8px 0 28px rgba(15,23,42,.12);font-family:inherit}'+
    'body.wx13-on #wx13{display:flex}'+
    '#wx13 .h{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #e5e9f2;background:#f7f9fc}'+
    '#wx13 .t{flex:1;min-width:0;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
    '#wx13 .t small{display:block;font-weight:400;font-size:11.5px;color:#64748b}'+
    '#wx13 button,#wx13 a.b{border:1px solid #d6dbe6;background:#fff;color:#0f172a;border-radius:8px;height:32px;min-width:32px;padding:0 10px;cursor:pointer;font-size:13px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;line-height:1}'+
    '#wx13 button:hover,#wx13 a.b:hover{background:#eef2fb}'+
    '#wx13 button[disabled]{opacity:.35;cursor:default}'+
    '#wx13 .f{flex:1;position:relative;background:#e9edf5}'+
    '#wx13 iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}'+
    '#wx13 .m{position:absolute;inset:0;display:none;align-items:center;justify-content:center;text-align:center;padding:24px;color:#475569;font-size:14px}'+
    '#wx13 .g{position:absolute;left:-5px;top:0;bottom:0;width:10px;cursor:col-resize}'+
    '#wx13 .g:hover{background:rgba(59,91,219,.18)}'+
    'tr.wx13-act td{background:rgba(59,91,219,.10)!important}'+
    '@media (max-width:900px){body.wx13-on{padding-right:0!important}#wx13{width:100vw}}'+
    'html.wx4-night #wx13{filter:invert(.92) hue-rotate(180deg)}'+
    'html.wx4-night #wx13 iframe{filter:invert(1) hue-rotate(180deg) contrast(1.1905)}';
    document.head.appendChild(s);
  }
  function el(){
    var p=document.getElementById('wx13'); if(p) return p;
    p=document.createElement('div'); p.id='wx13';
    p.innerHTML='<div class="g"></div><div class="h"><button class="pv" title="Anterior">&#8592;</button><button class="nx" title="Siguiente">&#8594;</button>'+
      '<div class="t"><span class="nm"></span><small class="sb"></small></div>'+
      '<a class="b ex" target="_blank" rel="noopener" title="Abrir en pestaña nueva">↗</a><button class="x" title="Cerrar (Esc)">✕</button></div>'+
      '<div class="f"><iframe title="CV"></iframe><div class="m"></div></div>';
    document.body.appendChild(p);
    p.querySelector('.x').onclick=close;
    p.querySelector('.pv').onclick=function(){step(-1)};
    p.querySelector('.nx').onclick=function(){step(1)};
    var g=p.querySelector('.g');
    g.addEventListener('mousedown',function(e){
      e.preventDefault(); var ifr=p.querySelector('iframe'); ifr.style.pointerEvents='none';
      function mv(ev){ var w=Math.min(Math.max(window.innerWidth-ev.clientX,320),window.innerWidth-360); setW(w+'px'); }
      function up(){ document.removeEventListener('mousemove',mv); document.removeEventListener('mouseup',up); ifr.style.pointerEvents=''; try{localStorage.setItem(LS,document.documentElement.style.getPropertyValue('--wx13w'))}catch(e){} }
      document.addEventListener('mousemove',mv); document.addEventListener('mouseup',up);
    });
    return p;
  }
  function setW(v){ document.documentElement.style.setProperty('--wx13w',v); }
  function links(){ return Array.prototype.slice.call(document.querySelectorAll('a.cv')).filter(function(a){return a.offsetParent!==null && a.getAttribute('href')}); }
  function rowInfo(a){
    var tr=a.closest('tr'), nm='', sb='';
    if(tr){ var tds=tr.querySelectorAll('td'); nm=(tr.querySelector('.name,.nm,strong,b,a:not(.cv)')||tds[0]||{}).textContent||''; sb=(tds[1]&&tds[1]!==a.closest('td'))?tds[1].textContent:''; }
    return {tr:tr,nm:nm.trim().replace(/\s+/g,' ').slice(0,80),sb:sb.trim().replace(/\s+/g,' ').slice(0,90)};
  }
  function show(a){
    css(); var p=el(); cur=a; open=true;
    var url=a.getAttribute('href'), info=rowInfo(a);
    document.querySelectorAll('tr.wx13-act').forEach(function(t){t.classList.remove('wx13-act')});
    if(info.tr){ info.tr.classList.add('wx13-act'); try{info.tr.scrollIntoView({block:'nearest'})}catch(e){} }
    p.querySelector('.nm').textContent=info.nm||'CV'; p.querySelector('.sb').textContent=info.sb;
    var ex=p.querySelector('.ex'); ex.href=url;
    var ifr=p.querySelector('iframe'), m=p.querySelector('.m'); m.style.display='none';
    var isPdf=/\.pdf(\?|#|$)/i.test(url), isDoc=/\.(docx?|rtf|odt)(\?|#|$)/i.test(url);
    ifr.src = isDoc ? 'https://docs.google.com/gview?embedded=1&url='+encodeURIComponent(url) : (isPdf? url+(url.indexOf('#')<0?'#toolbar=1&navpanes=0':'') : url);
    var L=links(), i=L.indexOf(a);
    p.querySelector('.pv').disabled=i<=0; p.querySelector('.nx').disabled=i<0||i>=L.length-1;
    try{ var sv=localStorage.getItem(LS); if(sv && !document.documentElement.style.getPropertyValue('--wx13w')) setW(sv); }catch(e){}
    document.body.classList.add('wx13-on');
  }
  function close(){
    open=false; cur=null; document.body.classList.remove('wx13-on');
    document.querySelectorAll('tr.wx13-act').forEach(function(t){t.classList.remove('wx13-act')});
    var p=document.getElementById('wx13'); if(p){ p.querySelector('iframe').src='about:blank'; }
  }
  function step(d){ var L=links(), i=L.indexOf(cur); if(i<0) return; var n=L[i+d]; if(n) show(n); }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.cv'); if(!a) return;
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1) return;
    if(!a.getAttribute('href')) return;
    e.preventDefault(); e.stopPropagation(); show(a);
  },true);
  document.addEventListener('keydown',function(e){
    if(!open) return;
    if(e.key==='Escape') close();
    else if((e.key==='ArrowDown'||e.key==='ArrowRight') && e.altKey) { e.preventDefault(); step(1); }
    else if((e.key==='ArrowUp'||e.key==='ArrowLeft') && e.altKey) { e.preventDefault(); step(-1); }
  });
})();
