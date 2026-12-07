/* WeAI design layer 7: uniform pipeline sizes, refined sidebar gradient, Analytics + AI redesign with fold/unfold, Settings page, Assistant + WhatsApp chat restyle, English-only UI strings and no emojis. Display-only: no data is read or written. */
(function(){
  if(window.__wx7)return;window.__wx7=1;
  var G='hue-rotate(180deg) invert(1) contrast(1.1905)';
  var HD='"Bricolage Grotesque","Segoe UI",system-ui,sans-serif',BD='"Instrument Sans","Segoe UI",system-ui,sans-serif',MN='"IBM Plex Mono",ui-monospace,monospace';
  var css=
  'html.wx4-night .wx7-keep{filter:'+G+'}html.wx4-night .wx7-keep img{filter:none}'+
  '#view .pboard{gap:14px!important;align-items:flex-start!important;padding-bottom:12px}'+
  '#view .pcol{flex:0 0 296px!important;width:296px!important;min-width:0!important;max-width:296px!important;box-sizing:border-box!important;display:flex;flex-direction:column}'+
  '#view .pcol .pcol-h{flex:0 0 auto}'+
  '#view .pcol .pcards{max-height:calc(100vh - 330px);min-height:120px;overflow-y:auto;overflow-x:hidden;padding-right:4px;display:flex;flex-direction:column;gap:10px}'+
  '#view .pcard{flex:0 0 auto!important;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;min-height:262px;display:flex!important;flex-direction:column;margin:0!important}'+
  '#view .pcard>*:last-child{margin-top:auto}'+
  '#view .pcard select{width:100%;box-sizing:border-box}'+
  '.side{background:linear-gradient(180deg,#0653A1 0%,#07509b 16%,#064785 34%,#053c6f 54%,#033157 76%,#00283f 100%)!important}'+
  '.side .brand{padding-bottom:6px}'+
  '.side .foot{border-top:1px solid rgba(255,255,255,.10)!important;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.18))!important}'+
  '#nav .item{border-radius:11px!important}#nav .item.active{background:rgba(255,255,255,.14)!important}'+
  '#nav .item .soon{display:none!important}'+
  '.wx7-h{display:flex!important;align-items:center;gap:8px;cursor:default}'+
  '.wx7-chev{flex:0 0 auto;width:26px;height:26px;border-radius:8px;border:1px solid #e4ecf2;background:#fff;color:#5a6b78;display:inline-grid;place-items:center;cursor:pointer;padding:0;transition:transform .2s,border-color .15s}'+
  '.wx7-chev:hover{border-color:#96D4E7;color:#0653A1}.wx7-chev svg{width:14px;height:14px;transition:transform .2s}'+
  '.wx7-chev[aria-expanded="false"] svg{transform:rotate(-90deg)}'+
  '.wx7-hide{display:none!important}'+
  '#view .sect-lbl{display:flex;align-items:center;gap:10px;margin:30px 0 14px;font:600 11.5px '+MN+';letter-spacing:.12em;text-transform:uppercase;color:#5a6b78}'+
  '#view .sect-lbl::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#e4ecf2,transparent)}'+
  '#view .an-card{background:#fff;border:1px solid #e4ecf2!important;border-radius:18px!important;padding:20px 22px!important;box-shadow:0 1px 2px rgba(15,34,51,.04),0 8px 24px rgba(15,34,51,.04)}'+
  '#view .an-2col,#view .an-3col{gap:16px!important}'+
  '#view .an-h{font:700 16px '+HD+'!important;color:#0f2233}'+
  '#view .kpi2{position:relative;background:#fff;border:1px solid #e4ecf2!important;border-radius:18px!important;padding:18px 20px!important;overflow:hidden;box-shadow:0 1px 2px rgba(15,34,51,.04)}'+
  '#view .kpi2::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#0653A1,#00A0C1)}'+
  '#view .kpi2 .kl{font:600 11px '+MN+'!important;letter-spacing:.1em;text-transform:uppercase;color:#5a6b78}'+
  '#view .kpi2 .kn{font:800 34px/1.1 '+HD+'!important;margin:6px 0 4px}'+
  '.wx7-road{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:12px 0 10px}'+
  '.wx7-rc{background:#fff;border:1px solid #e4ecf2;border-radius:14px;padding:14px 16px;position:relative}'+
  '.wx7-rc b{display:block;font:700 14px '+HD+';color:#0f2233;margin:0 0 4px;padding-right:70px}'+
  '.wx7-rc span.d{font:500 12.5px/1.5 '+BD+';color:#33414d}'+
  '.wx7-tag{position:absolute;top:12px;right:12px;font:600 10px '+MN+';letter-spacing:.08em;text-transform:uppercase;border-radius:99px;padding:3px 9px;background:#fdf1e7;color:#c2610f}'+
  '.wx7-live{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px}'+
  '.wx7-live em{font:600 10px '+MN+';letter-spacing:.1em;text-transform:uppercase;color:#5a6b78;font-style:normal;margin-right:4px}'+
  '.wx7-live i{font:600 12px '+BD+';font-style:normal;background:#e8f7f0;color:#13805a;border-radius:99px;padding:4px 11px}'+
  '.wx7-set{max-width:880px;margin:0 auto;padding:6px 0 40px}'+
  '.wx7-set h2{font:800 26px '+HD+';margin:0 0 4px;color:#0f2233}.wx7-set>p{margin:0 0 22px;color:#5a6b78;font:500 14px '+BD+'}'+
  '.wx7-sc{background:#fff;border:1px solid #e4ecf2;border-radius:18px;margin:0 0 16px;box-shadow:0 1px 2px rgba(15,34,51,.04);overflow:hidden}'+
  '.wx7-sc>header{display:flex;align-items:center;gap:10px;padding:16px 20px;font:700 15px '+HD+';color:#0f2233}'+
  '.wx7-sc>header .wx7-chev{margin-left:auto}'+
  '.wx7-sb{padding:2px 20px 18px}'+
  '.wx7-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;border-top:1px solid #eef3f7;flex-wrap:wrap}'+
  '.wx7-row:first-child{border-top:0}.wx7-row b{font:600 13.5px '+BD+';color:#0f2233;display:block}.wx7-row small{font:500 12px '+BD+';color:#5a6b78}'+
  '.wx7-seg{display:inline-flex;background:#eef4f9;border:1px solid #e4ecf2;border-radius:12px;padding:3px;gap:2px}'+
  '.wx7-seg button{border:0;background:transparent;color:#5a6b78;border-radius:9px;padding:7px 14px;font:600 12.5px '+BD+';cursor:pointer}'+
  '.wx7-seg button[aria-pressed="true"]{background:#fff;color:#0f2233;box-shadow:0 1px 2px rgba(15,34,51,.12)}'+
  '.wx7-kb{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;align-items:center}'+
  '.wx7-kb kbd{font:600 11px '+MN+';background:#f6f9fc;border:1px solid #e4ecf2;border-radius:7px;padding:3px 8px;color:#0f2233}'+
  '.wx7-btn{border:1px solid #0653A1;background:#fff;color:#0653A1;border-radius:10px;padding:8px 14px;font:600 12.5px '+BD+';cursor:pointer}.wx7-btn:hover{background:#0653A1;color:#fff}'+
  'html.wx7-compact #view .pcard{min-height:0}html.wx7-compact #view tbody td{padding-top:6px!important;padding-bottom:6px!important}'+
  '#assistant{border-radius:22px!important;overflow:hidden!important;border:1px solid #e4ecf2!important;box-shadow:0 28px 70px rgba(15,34,51,.30)!important;background:#fff!important}'+
  '#assistant .ah{background:linear-gradient(135deg,#00415E,#0653A1 70%,#00A0C1)!important;color:#fff!important;padding:14px 16px!important;display:flex;align-items:center;gap:10px;border:0!important}'+
  '#assistant .ah .t{font:700 15px '+HD+'!important;color:#fff!important;margin-right:auto}#assistant .ah .s{font:500 12px '+MN+'!important;color:rgba(255,255,255,.72)!important}'+
  '#assistant .ah button{background:rgba(255,255,255,.14)!important;border:0!important;color:#fff!important;border-radius:10px!important;width:32px;height:32px;display:inline-grid;place-items:center;cursor:pointer}'+
  '#aBody{background:#f6f9fc!important;padding:16px!important;display:flex;flex-direction:column;gap:12px}'+
  '#aBody .bub{max-width:90%!important;border-radius:18px!important;padding:11px 15px!important;font:500 13.5px/1.55 '+BD+'!important;box-shadow:0 1px 2px rgba(15,34,51,.05)}'+
  '#aBody .bub.me{align-self:flex-end;margin-left:auto!important;background:linear-gradient(135deg,#0653A1,#0a74c2)!important;color:#fff!important;border-bottom-right-radius:6px!important}'+
  '#aBody .bub:not(.me){align-self:flex-start;background:#fff!important;border:1px solid #e4ecf2!important;color:#0f2233!important;border-bottom-left-radius:6px!important}'+
  '#aBody .fb-btn{border:1px solid #e4ecf2!important;background:#fff!important;border-radius:9px!important;width:30px;height:28px;display:inline-grid;place-items:center;cursor:pointer;color:#5a6b78;padding:0}'+
  'div:has(>#waThread){border-radius:22px!important;overflow:hidden!important;box-shadow:0 28px 70px rgba(15,34,51,.32)!important}'+
  'div:has(>#waThread)>div:first-child{background:linear-gradient(135deg,#00415E,#0653A1)!important;color:#fff!important;border-bottom:0!important;padding:16px 20px!important}'+
  'div:has(>#waThread)>div:first-child div{color:#fff!important}'+
  '#waX{background:rgba(255,255,255,.16)!important;color:#fff!important;border:0!important;border-radius:10px!important;padding:7px 13px!important;cursor:pointer}'+
  '#waThread{background:#eaf1f6!important;padding:18px 22px!important}'+
  '#waThread>div>div[style*="dcf3e4"]{background:#d3f2df!important;border-radius:16px 16px 4px 16px!important;box-shadow:0 1px 2px rgba(15,34,51,.08);padding:10px 14px!important;font-size:13.5px!important;color:#0f2233}'+
  '#waThread>div>div[style*="eef1f4"]{background:#fff!important;border:1px solid #e4ecf2;border-radius:16px 16px 16px 4px!important;box-shadow:0 1px 2px rgba(15,34,51,.05);padding:10px 14px!important;font-size:13.5px!important;color:#0f2233}'+
  '#waComp{background:#fff!important;border-top:1px solid #e4ecf2!important;padding:14px 20px!important}'+
  '#waSend{background:linear-gradient(135deg,#1ea672,#13805a)!important;color:#fff!important;border:0!important;border-radius:999px!important;padding:10px 24px!important;font-weight:700!important;cursor:pointer;box-shadow:0 6px 16px rgba(30,166,114,.3)}'+
  '#waHandBox{border-radius:18px!important;box-shadow:0 24px 60px rgba(15,34,51,.28)!important;border:1px solid #e4ecf2!important;overflow:hidden}'+
  '#waHandBox button{border-radius:999px!important;cursor:pointer}';
  css+='div:has(>#waThread){max-width:780px!important}#waComp{max-height:36%!important;gap:6px!important}#waComp textarea{min-height:64px}#waHandBox>div:first-child{background:linear-gradient(135deg,#00415E,#0653A1)!important;color:#fff!important;padding:14px 18px!important;font-weight:700!important}#waHandBox>div:first-child *{color:#fff!important}#waHandBox{max-width:420px}';
  css+='#view .pw-card{position:relative;border-radius:20px!important;border:1px solid #e4ecf2!important;background:linear-gradient(180deg,#fff,#f7fbff)!important;box-shadow:0 1px 2px rgba(15,34,51,.04),0 14px 34px rgba(15,34,51,.07)!important;overflow:hidden;padding:24px 26px!important}'+
  '#view .pw-card::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#0653A1,#00A0C1 55%,#F07E2E)}'+
  '#view .pw-top{gap:18px}'+
  '#view .pw-foot{padding-top:6px}'+
  '#view .jdmini{border:1px dashed #cfdce7!important;border-radius:16px!important;background:#fff!important}'+
  '#view .pw-tabs{display:flex!important;gap:4px;padding:5px;background:#eef4f9;border:1px solid #e4ecf2!important;border-radius:14px;width:fit-content;max-width:100%;overflow-x:auto;margin:16px 0 14px!important}'+
  '#view .pw-tab{border:0!important;border-radius:10px!important;padding:8px 16px!important;font:600 13px '+BD+'!important;color:#5a6b78;box-shadow:none!important;transition:background .15s,color .15s}'+
  '#view .pw-tab:hover:not(.on){background:rgba(255,255,255,.65);color:#0f2233}'+
  '#view .pw-tab.on{background:#fff!important;color:#0653A1!important;box-shadow:0 1px 3px rgba(15,34,51,.16)!important}'+
  '#view .pw-actions{display:flex!important;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 16px;background:#fff;border:1px solid #e4ecf2;border-radius:16px;margin:0 0 14px!important}'+
  '#view .pw-actions>button,#view .pw-actions>a{border-radius:10px!important;font:600 12.5px '+BD+'!important;padding:9px 14px!important}'+
  '#view .pboard-hint{font:500 11.5px '+MN+'!important;letter-spacing:.02em;color:#5a6b78;margin:0 0 10px!important}'+
  '#view .pcol-h{font:700 13px '+HD+'}';
  var st=document.createElement('style');st.id='wx7-css';st.textContent=css;document.head.appendChild(st);

  var EMO=/[⏰-⏿⌚⌛⚠✅❌✨❗⭐⭕\u{1F300}-\u{1FAFF}️‍]/gu;
  var TR=[[/Mensajes de WhatsApp que necesitan a una persona/g,'WhatsApp messages that need a person'],[/\bAbrir chat\b/g,'Open chat'],[/^Atendido$/g,'Handled'],[/Sin identificar/g,'Unidentified'],[/WhatsApp: (\d+) por atender/g,'WhatsApp: $1 to review'],[/(\d+) borradores/g,'$1 drafts'],[/\bborradores\b/g,'drafts'],[/\bcon error\b/g,'with errors'],[/Importado de Hireflix \(sin cliente asignado\)/g,'Imported from Hireflix (no client assigned)']];
  function clean(){
    var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p||p.closest('script,style,textarea,input,#waThread,.bub'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
    var n,list=[];while(n=tw.nextNode())list.push(n);
    list.forEach(function(n){var t=n.nodeValue,o=t;EMO.lastIndex=0;if(EMO.test(t)){EMO.lastIndex=0;t=t.replace(EMO,'').replace(/^\s{2,}/,' ')}EMO.lastIndex=0;for(var i=0;i<TR.length;i++)t=t.replace(TR[i][0],TR[i][1]);if(t!==o)n.nodeValue=t});
    Array.prototype.forEach.call(document.querySelectorAll('[placeholder],[title]'),function(e){['placeholder','title'].forEach(function(a){var v=e.getAttribute(a);EMO.lastIndex=0;if(v&&EMO.test(v)){EMO.lastIndex=0;e.setAttribute(a,v.replace(EMO,'').trim())}EMO.lastIndex=0})})
  }
  var ICON={up:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.3 7a2 2 0 0 1-2 1.7H7"/></svg>',dn:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 13V4h3v9zM17 13l-4 8a2 2 0 0 1-2-2v-4H5a2 2 0 0 1-2-2.3l1.3-7A2 2 0 0 1 6.3 5H17"/></svg>',chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'};
  function fb(){
    Array.prototype.forEach.call(document.querySelectorAll('#aBody .fb-btn'),function(x){if(x.getAttribute('data-wx7'))return;x.setAttribute('data-wx7','1');var first=!x.previousElementSibling||!x.previousElementSibling.classList.contains('fb-btn');x.innerHTML=first?ICON.up:ICON.dn;x.setAttribute('aria-label',first?'Helpful':'Not helpful')});
    var ah=document.querySelector('#assistant .ah');if(ah)ah.classList.add('wx7-keep');
    var wh=document.querySelector('div:has(>#waThread)>div:first-child');if(wh)wh.classList.add('wx7-keep');
    var hb=document.querySelector('#waHandBox>div:first-child');if(hb)hb.classList.add('wx7-keep')}

  var fold={};try{fold=JSON.parse(localStorage.getItem('wx7-fold')||'{}')}catch(e){}
  function save(){try{localStorage.setItem('wx7-fold',JSON.stringify(fold))}catch(e){}}
  function apply(h,els,key){var c=fold[key]===true;els.forEach(function(e){e.classList.toggle('wx7-hide',c)});var b=h.querySelector('.wx7-chev');if(b)b.setAttribute('aria-expanded',c?'false':'true')}
  function makeFold(h,els,key,def){
    if(fold[key]===undefined&&def!==undefined){fold[key]=def}
    if(!h.getAttribute('data-wx7')){h.setAttribute('data-wx7','1');h.classList.add('wx7-h');
      var b=document.createElement('button');b.type='button';b.className='wx7-chev';b.setAttribute('aria-label','Collapse or expand section');b.innerHTML=ICON.chev;
      b.onclick=function(ev){ev.stopPropagation();fold[key]=!(fold[key]===true);save();apply(h,h.__els||els,key)};
      h.insertBefore(b,h.firstChild)}
    h.__els=els;apply(h,els,key)}
  function sections(){
    var c=document.querySelector('#view .content');if(!c)return;
    if(c.querySelector('.an-title')){Array.prototype.slice.call(c.children).filter(function(k){return k.classList.contains('sect-lbl')}).forEach(function(h){var els=[],n=h.nextElementSibling;while(n&&!n.classList.contains('sect-lbl')){els.push(n);n=n.nextElementSibling}makeFold(h,els,'an:'+(h.textContent||'').trim().slice(0,24))})}
    var pt=document.getElementById('pageTitle');
    if(pt&&/^AI$/.test(pt.textContent.trim())){Array.prototype.forEach.call(c.querySelectorAll('h3'),function(h){if(h.closest('.wx7-road'))return;var els=[],n=h.nextElementSibling;while(n&&n.tagName!=='H3'){els.push(n);n=n.nextElementSibling}makeFold(h,els,'ai:'+(h.textContent||'').trim().slice(0,28),true)})}
  }
  function roadmap(){
    var cs=Array.prototype.filter.call(document.querySelectorAll('#view .an-intel'),function(e){var h=e.querySelector('h3');return h&&/Coming soon/i.test(h.textContent)})[0];
    if(!cs||cs.getAttribute('data-wx7r'))return;var ul=cs.querySelector('ul');if(!ul)return;cs.setAttribute('data-wx7r','1');
    var grid=document.createElement('div');grid.className='wx7-road';
    Array.prototype.forEach.call(ul.children,function(li){var b=li.querySelector('b');var title=b?b.textContent.replace(/:\s*$/,''):'Planned';var d=li.textContent.replace(b?b.textContent:'','').replace(/^\s*:?\s*/,'');var a=document.createElement('div');a.className='wx7-rc';a.innerHTML='<span class="wx7-tag">Planned</span><b></b><span class="d"></span>';a.querySelector('b').textContent=title;a.querySelector('.d').textContent=d;grid.appendChild(a)});
    ul.style.display='none';ul.parentNode.insertBefore(grid,ul);
    var p=cs.querySelector('p.muted');if(p){var m=p.textContent.replace(/^Already live today:\s*/i,'');var items=m.replace(/\.$/,'').split(/,\s*(?:and\s+)?|\s+and\s+/).filter(Boolean);var live=document.createElement('div');live.className='wx7-live';live.innerHTML='<em>Live today</em>';items.forEach(function(t){var i=document.createElement('i');i.textContent=t.trim();live.appendChild(i)});p.style.display='none';p.parentNode.insertBefore(live,p)}
  }

  var comp=false;try{comp=localStorage.getItem('wx7-compact')==='1'}catch(e){}
  if(comp)document.documentElement.classList.add('wx7-compact');
  function night(){return document.documentElement.classList.contains('wx4-night')}
  function settings(){
    var v=document.getElementById('view');if(!v)return;
    var pt=document.getElementById('pageTitle'),cr=document.getElementById('crumb');if(pt)pt.textContent='Settings';if(cr)cr.textContent='Help & settings';
    Array.prototype.forEach.call(document.querySelectorAll('#nav .item'),function(i){var l=i.querySelector('.lbl');i.classList.toggle('active',!!(l&&/^Settings$/.test(l.textContent.trim())))});
    var who=document.getElementById('who'),email=who?(who.textContent||'').trim():'';
    var chev='<button type="button" class="wx7-chev" aria-expanded="true" aria-label="Collapse or expand">'+ICON.chev+'</button>';
    v.innerHTML='<div class="content"><div class="wx7-set"><h2>Settings</h2><p>Personal preferences for this browser. They never change anyone else’s view.</p>'+
    '<section class="wx7-sc"><header>Appearance'+chev+'</header><div class="wx7-sb">'+
    '<div class="wx7-row"><div><b>Theme</b><small>Day is the default. Night uses the same brand colors on a dark surface.</small></div><div class="wx7-seg" id="wx7-th"><button type="button" data-t="d">Day</button><button type="button" data-t="n">Night</button></div></div>'+
    '<div class="wx7-row"><div><b>Density</b><small>Compact fits more candidates on screen.</small></div><div class="wx7-seg" id="wx7-dn"><button type="button" data-d="0">Comfortable</button><button type="button" data-d="1">Compact</button></div></div>'+
    '<div class="wx7-row"><div><b>Left menu</b><small>Fold or unfold every section at once.</small></div><div class="wx7-seg" id="wx7-mn"><button type="button" data-m="1">Expand all</button><button type="button" data-m="0">Collapse all</button></div></div></div></section>'+
    '<section class="wx7-sc"><header>Keyboard shortcuts'+chev+'</header><div class="wx7-sb"><div class="wx7-kb"><kbd>⌘ K</kbd><span>Open quick search (Ctrl K on Windows)</span><kbd>Esc</kbd><span>Close search, drawers and dialogs</span><kbd>↑ ↓ Enter</kbd><span>Move and open inside quick search</span></div></div></section>'+
    '<section class="wx7-sc" data-k="account"><header>Account'+chev+'</header><div class="wx7-sb"><div class="wx7-row"><div><b></b><small>Signed in</small></div><button type="button" class="wx7-btn" id="wx7-out">Sign out</button></div></div></section>'+
    '<section class="wx7-sc"><header>About'+chev+'</header><div class="wx7-sb"><div class="wx7-row"><div><b>WeAI</b><small>Wexpand recruiting platform · Aurora design</small></div></div></div></section></div></div>';
    v.querySelector('.wx7-sc[data-k="account"] b').textContent=email||'Your account';
    function paint(){var n=night();v.querySelector('#wx7-th [data-t="d"]').setAttribute('aria-pressed',n?'false':'true');v.querySelector('#wx7-th [data-t="n"]').setAttribute('aria-pressed',n?'true':'false');var c=document.documentElement.classList.contains('wx7-compact');v.querySelector('#wx7-dn [data-d="0"]').setAttribute('aria-pressed',c?'false':'true');v.querySelector('#wx7-dn [data-d="1"]').setAttribute('aria-pressed',c?'true':'false')}
    paint();
    v.querySelector('#wx7-th').onclick=function(e){var b=e.target.closest('button');if(!b)return;var want=b.getAttribute('data-t')==='n';if(want!==night()){var x=document.getElementById('wx4-nb');x&&x.click()}setTimeout(paint,80)};
    v.querySelector('#wx7-dn').onclick=function(e){var b=e.target.closest('button');if(!b)return;var on=b.getAttribute('data-d')==='1';document.documentElement.classList.toggle('wx7-compact',on);try{localStorage.setItem('wx7-compact',on?'1':'0')}catch(x){}paint()};
    v.querySelector('#wx7-mn').onclick=function(e){var b=e.target.closest('button');if(!b)return;var open=b.getAttribute('data-m')==='1';Array.prototype.forEach.call(document.querySelectorAll('#nav .wx3-grp'),function(g){var nx=g.nextElementSibling;if(nx&&nx.hidden===open)g.click()})};
    v.querySelector('#wx7-out').onclick=function(){var l=document.getElementById('logoutBtn');l&&l.click()};
    Array.prototype.forEach.call(v.querySelectorAll('.wx7-sc>header .wx7-chev'),function(b){b.onclick=function(){var body=b.closest('.wx7-sc').querySelector('.wx7-sb'),open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',open?'false':'true');body.classList.toggle('wx7-hide',open)}});
    window.scrollTo(0,0)}
  document.addEventListener('click',function(e){var it=e.target.closest&&e.target.closest('#nav .item');if(!it)return;var l=it.querySelector('.lbl');if(l&&/^Settings$/.test(l.textContent.trim())){e.preventDefault();e.stopPropagation();settings()}},true);

  function media(){if(typeof sb==='undefined')return;Array.prototype.forEach.call(document.querySelectorAll('[data-wxm]:not([data-wxd])'),function(x){x.setAttribute('data-wxd','1');sb.storage.from('wa-media').createSignedUrl(x.getAttribute('data-wxm'),3600,x.hasAttribute('data-wxdl')?{download:x.getAttribute('data-wxdl')||true}:undefined).then(function(r){var u=r&&r.data&&r.data.signedUrl;if(!u)return;if(x.tagName==='A')x.href=u;else x.src=u}).catch(function(){})})}
  var t=null;function tick(){if(t)return;t=setTimeout(function(){t=null;try{clean()}catch(e){}try{fb()}catch(e){}try{sections()}catch(e){}try{roadmap()}catch(e){}try{media()}catch(e){}},250)}
  new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});tick();
})();
