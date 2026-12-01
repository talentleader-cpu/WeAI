/* WeAI design layer 8: candidate side drawer (layout, fit ring, collapsible sections). Display-only. */
(function(){
  if(window.__wx8)return;window.__wx8=1;
  var HD='"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',BD='"Instrument Sans","Segoe UI",system-ui,sans-serif',MN='"IBM Plex Mono",ui-monospace,monospace';
  var css=
  '#drawer{width:520px!important}'+
  '#drawer .ico{width:16px!important;height:16px!important;flex:0 0 auto}'+
  '#drawer .cp-head{display:flex!important;align-items:center;flex-wrap:wrap;gap:4px 16px;padding:6px 0 14px}'+
  '#drawer .cp-head .cav{width:68px!important;height:68px!important;border-radius:50%;object-fit:cover;border:3px solid #fff;box-shadow:0 4px 14px rgba(15,34,51,.18)}'+
  '#drawer .cp-head .nm{font:700 17px '+HD+';color:#0f2233;flex:1 1 220px}'+
  '#drawer .cp-head .rl{flex:1 1 100%;font:500 13px '+BD+';color:#5a6b78}'+
  '#drawer .cp-circles{display:flex!important;gap:10px;margin:2px 0 16px}'+
  '#drawer .cp-circ{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;background:#f6f9fc;border:1px solid #e4ecf2;border-radius:14px}'+
  '#drawer .cp-circ .c{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;border:4px solid #0653A1;background:#fff;font:700 14px '+HD+';color:#0f2233}'+
  '#drawer .cp-circ .cc-amber{border-color:#F7A700}#drawer .cp-circ .cc-pink{border-color:#F07E2E}#drawer .cp-circ .cc-purple{border-color:#0653A1}'+
  '#drawer .cp-circ .l{font:600 10.5px '+MN+';letter-spacing:.08em;text-transform:uppercase;color:#5a6b78}'+
  '#drawer .wx8-acts{display:flex!important;flex-wrap:wrap;gap:8px!important;margin:0 0 6px!important}'+
  '#drawer .wx8-acts .btn-primary,#drawer .wx8-acts .btn-ghost,#drawer .wx8-acts button,#drawer .wx8-acts a{display:inline-flex!important;align-items:center;gap:6px;padding:8px 13px!important;border-radius:10px!important;font:600 12.5px '+BD+'!important;white-space:nowrap;text-decoration:none;cursor:pointer;height:auto!important;width:auto!important}'+
  '#drawer .wx8-acts .btn-primary{background:#0653A1!important;color:#fff!important;border:0!important}'+
  '#drawer .wx8-acts .btn-ghost{background:#fff!important;color:#0653A1!important;border:1px solid #d5e0e9!important}'+
  '#drawer .cp-sect{display:flex!important;align-items:center;gap:8px;margin:22px 0 10px!important;font:600 11.5px '+MN+'!important;letter-spacing:.12em;text-transform:uppercase;color:#5a6b78!important}'+
  '#drawer .cp-sect::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#e4ecf2,transparent);order:5}'+
  '#drawer .wx8-chev{width:24px;height:24px;border-radius:8px;border:1px solid #e4ecf2;background:#fff;color:#5a6b78;display:inline-grid;place-items:center;cursor:pointer;padding:0;order:0}'+
  '#drawer .wx8-chev svg{width:13px;height:13px;transition:transform .2s}#drawer .wx8-chev[aria-expanded="false"] svg{transform:rotate(-90deg)}'+
  '#drawer .cp-grid{display:grid!important;grid-template-columns:1fr 1fr;gap:10px 18px}'+
  '#drawer .cp-f .k{font:600 10.5px '+MN+';letter-spacing:.08em;text-transform:uppercase;color:#5a6b78;margin-bottom:2px}'+
  '#drawer .cp-f .v{font:500 13px '+BD+';color:#0f2233;overflow-wrap:anywhere}'+
  '#drawer .cp-skills{display:flex!important;flex-wrap:wrap;gap:6px}'+
  '#drawer .cp-skills>*{background:#eef4f9;border:1px solid #e4ecf2;border-radius:99px;padding:4px 11px;font:600 12px '+BD+';color:#0f2233}'+
  '.wx8-hide{display:none!important}'+
  '.wx8-ring{--p:0;width:64px;height:64px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;background:conic-gradient(var(--rc,#0653A1) calc(var(--p)*1%),#e4ecf2 0);position:relative}'+
  '.wx8-ring::before{content:"";position:absolute;inset:6px;border-radius:50%;background:#fff}'+
  '.wx8-ring b{position:relative;font:800 16px '+HD+';color:#0f2233}'+
  '.wx8-fit{display:flex;align-items:center;gap:14px;padding:12px 14px;background:#f6f9fc;border:1px solid #e4ecf2;border-radius:14px;margin:0 0 8px}'+
  '.wx8-fit span{font:600 13.5px '+BD+';color:#0f2233}.wx8-fit small{display:block;font:500 11.5px '+BD+';color:#5a6b78}';
    css+='.wx8-mini{width:38px!important;height:38px!important}.wx8-mini::before{inset:4px!important}.wx8-mini b{font-size:12px!important}';
var st=document.createElement('style');st.id='wx8-css';st.textContent=css;document.head.appendChild(st);
  var chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  var st8={};try{st8=JSON.parse(localStorage.getItem('wx8-dr')||'{}')}catch(e){}
  function save(){try{localStorage.setItem('wx8-dr',JSON.stringify(st8))}catch(e){}}
  var OPEN=/^(candidate details|skills|positions applied|predictive score)/i;
  function fold(){
    var b=document.getElementById('dBody');if(!b)return;
    var kids=Array.prototype.slice.call(b.children);
    if(kids[2]&&!kids[2].classList.contains('cp-sect')&&!kids[2].classList.contains('cp-circles')&&kids[2].querySelector('button,a'))kids[2].classList.add('wx8-acts');
    kids.forEach(function(h){
      if(!h.classList.contains('cp-sect'))return;
      var key=(h.textContent||'').replace(/\d+\s*$/,'').trim().toLowerCase().slice(0,30);
      var els=[],n=h.nextElementSibling;while(n&&!n.classList.contains('cp-sect')){els.push(n);n=n.nextElementSibling}
      if(!els.length)return;
      if(!h.getAttribute('data-wx8')){h.setAttribute('data-wx8','1');
        var bt=document.createElement('button');bt.type='button';bt.className='wx8-chev';bt.setAttribute('aria-label','Collapse or expand section');bt.innerHTML=chev;
        bt.onclick=function(ev){ev.stopPropagation();var k=h.getAttribute('data-k');st8[k]=!(st8[k]===true);save();ap(h)};
        h.insertBefore(bt,h.firstChild);h.style.cursor='pointer';h.onclick=function(){bt.click()}}
      h.setAttribute('data-k',key);h.__els=els;
      if(st8[key]===undefined)st8[key]=!OPEN.test(key);
      ap(h)});
    ring()}
  function ap(h){var c=st8[h.getAttribute('data-k')]===true;(h.__els||[]).forEach(function(e){e.classList.toggle('wx8-hide',c)});var b=h.querySelector('.wx8-chev');if(b)b.setAttribute('aria-expanded',c?'false':'true')}
  function ring(){
    var s=document.getElementById('dScore');if(!s||s.getAttribute('data-wx8'))return;
    var els=s.querySelectorAll('*');var num=null;Array.prototype.forEach.call(els,function(e){if(!num&&!e.children.length&&/^\d{1,3}$/.test((e.textContent||'').trim()))num=e});
    if(!num)return;s.setAttribute('data-wx8','1');
    var v=Math.max(0,Math.min(100,parseInt(num.textContent,10)));
    var r=document.createElement('div');r.className='wx8-ring';r.style.setProperty('--p',v);r.style.setProperty('--rc',v>=70?'#1ea672':v>=45?'#F7A700':'#F07E2E');r.innerHTML='<b>'+v+'</b>';
    var w=document.createElement('div');w.className='wx8-fit';var tt=document.createElement('span');var pos=s.querySelector('b');tt.textContent=pos?pos.textContent:'Predictive fit';var sm=document.createElement('small');sm.textContent='Predictive fit score';tt.appendChild(sm);w.appendChild(r);w.appendChild(tt);s.insertBefore(w,s.firstChild)}
  function cardRings(){
    Array.prototype.forEach.call(document.querySelectorAll('#view .pcard .p-badgecol .chip'),function(c){
      if(c.getAttribute('data-wx8'))return;
      var ti=c.getAttribute('title')||'';if(!/predictive fit/i.test(ti))return;
      var m=/^\s*(\d{1,3})\s*$/.exec(c.textContent||'');if(!m)return;
      c.setAttribute('data-wx8','1');var v=Math.min(100,+m[1]);
      var r=document.createElement('div');r.className='wx8-ring wx8-mini';r.title=ti+': '+v;r.style.setProperty('--p',v);r.style.setProperty('--rc',v>=70?'#1ea672':v>=45?'#F7A700':'#F07E2E');r.innerHTML='<b>'+v+'</b>';
      c.style.display='none';c.parentNode.insertBefore(r,c)});
  }
  var t=null;function tick(){if(t)return;t=setTimeout(function(){t=null;try{fold()}catch(e){}try{cardRings()}catch(e){}},200)}
  var o=new MutationObserver(tick);var dr=document.getElementById('drawer'),vw=document.getElementById('view');
  if(dr)o.observe(dr,{childList:true,subtree:true});if(vw)o.observe(vw,{childList:true,subtree:true});tick();
})();
