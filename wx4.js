/* WeAI design layer 4: Night mode (whole-app, per-viewer) + Cmd/Ctrl+K command palette. No data access; only toggles a class and clicks existing nav items. */
(function(){
  if(window.__wx4)return;window.__wx4=1;
  var F='invert(.92) hue-rotate(180deg)',G='hue-rotate(180deg) invert(1) contrast(1.1905)';
  var css=
  'html.wx4-night{filter:'+F+';background:#fff}'+
  'html.wx4-night .side,html.wx4-night video,html.wx4-night canvas,html.wx4-night img,html.wx4-night .wx4-keep{filter:'+G+'}'+
  'html.wx4-night .side img,html.wx4-night .wx4-keep img{filter:none}'+
  '#wx4-bar{display:flex;gap:6px;margin:10px 12px 4px}'+
  '#wx4-bar button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:10px;padding:8px 8px;font:600 12px "Instrument Sans",system-ui,sans-serif;cursor:pointer}'+
  '#wx4-bar button:hover{background:rgba(255,255,255,.2)}'+
  '#wx4-bar kbd{font:500 10px "IBM Plex Mono",monospace;opacity:.7;border:1px solid rgba(255,255,255,.3);border-radius:5px;padding:0 4px}'+
  '#wx4-pal{position:fixed;inset:0;z-index:99999;background:rgba(15,34,51,.45);display:flex;align-items:flex-start;justify-content:center;padding-top:14vh}'+
  '#wx4-pal[hidden]{display:none!important}'+
  '#wx4-pal .bx{width:min(560px,92vw);background:#fff;border-radius:16px;box-shadow:0 24px 60px rgba(15,34,51,.35);overflow:hidden;border:1px solid #e4ecf2}'+
  '#wx4-pal input{width:100%;box-sizing:border-box;border:0;border-bottom:1px solid #e4ecf2;padding:16px 18px;font:500 15px "Instrument Sans",system-ui,sans-serif;color:#0f2233;outline:none;background:#fff}'+
  '#wx4-pal ul{list-style:none;margin:0;padding:6px;max-height:50vh;overflow:auto}'+
  '#wx4-pal li{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;font:600 13.5px "Instrument Sans",system-ui,sans-serif;color:#0f2233;cursor:pointer}'+
  '#wx4-pal li small{font:500 10.5px "IBM Plex Mono",monospace;letter-spacing:.06em;text-transform:uppercase;color:#5a6b78}'+
  '#wx4-pal li.on{background:#0653A1;color:#fff}#wx4-pal li.on small{color:#cfe3f7}'+
  '#wx4-pal .ft{padding:8px 14px;border-top:1px solid #e4ecf2;font:500 11px "IBM Plex Mono",monospace;color:#5a6b78}';
  var st=document.createElement('style');st.id='wx4-css';st.textContent=css;document.head.appendChild(st);

  function night(on){document.documentElement.classList.toggle('wx4-night',!!on);try{localStorage.setItem('wx4-night',on?'1':'0')}catch(e){}paint();if(on)scan();else Array.prototype.forEach.call(document.querySelectorAll('.wx4-keep'),function(x){x.classList.remove('wx4-keep')})}
  function isNight(){return document.documentElement.classList.contains('wx4-night')}
  try{if(localStorage.getItem('wx4-night')==='1')document.documentElement.classList.add('wx4-night')}catch(e){}

  function paint(){var b=document.getElementById('wx4-nb');if(b)b.querySelector('span').textContent=isNight()?'Day mode':'Night mode'}
  function bar(){
    var nav=document.getElementById('nav');if(!nav||document.getElementById('wx4-bar'))return;
    var d=document.createElement('div');d.id='wx4-bar';
    d.innerHTML='<button type="button" id="wx4-kb" aria-label="Open command palette"><span>Search</span><kbd>⌘K</kbd></button><button type="button" id="wx4-nb" aria-label="Toggle night mode"><span>Night mode</span></button>';
    nav.parentNode.insertBefore(d,nav);
    d.querySelector('#wx4-kb').onclick=openPal;d.querySelector('#wx4-nb').onclick=function(){night(!isNight())};
    paint();
  }

  var pal=null,sel=0,list=[];
  function items(){
    var a=[],nav=document.getElementById('nav');
    if(nav)Array.prototype.forEach.call(nav.querySelectorAll('.item'),function(it){var l=it.querySelector('.lbl');if(l)a.push({t:l.textContent.trim(),k:'Go to',run:function(){it.click()}})});
    a.push({t:isNight()?'Switch to day mode':'Switch to night mode',k:'Appearance',run:function(){night(!isNight())}});
    return a;
  }
  function draw(){
    var ul=pal.querySelector('ul');ul.innerHTML='';
    if(!list.length){ul.innerHTML='<li><span>No matches</span></li>';return}
    list.forEach(function(x,i){var li=document.createElement('li');li.className=i===sel?'on':'';li.innerHTML='<span></span><small></small>';li.firstChild.textContent=x.t;li.lastChild.textContent=x.k;li.onmousedown=function(e){e.preventDefault();run(i)};ul.appendChild(li)});
  }
  function render(q){
    q=(q||'').toLowerCase().trim();
    list=items().filter(function(x){return !q||x.t.toLowerCase().indexOf(q)>-1});
    if(sel>=list.length)sel=0;
    draw();remote(q);
  }
  var rt=null,rs=0;
  function goCand(c){
    if(typeof renderCandidates!=='function')return;
    renderCandidates();var qi=document.getElementById('q');if(!qi)return;
    qi.value=c.full_name;qi.dispatchEvent(new Event('input',{bubbles:true}));
    var n=0;(function w(){if(n++>40)return;try{if(currentRows.length&&currentRows[0].id===c.id){openDrawer(0);return}}catch(e){}setTimeout(w,200)})();
  }
  function goClient(c){
    var go=function(){try{if(clientsData.find(function(x){return x.id===c.id})){openClient(c.id);return true}}catch(e){}return false};
    if(go())return;
    Array.prototype.forEach.call(document.querySelectorAll('#nav .item'),function(it){var l=it.querySelector('.lbl');if(l&&l.textContent.trim()==='Clients')it.click()});
    var n=0;(function w(){if(n++>30)return;if(!go())setTimeout(w,200)})();
  }
  function remote(q){
    clearTimeout(rt);if(q.length<2||typeof sb==='undefined')return;
    var my=++rs;
    rt=setTimeout(function(){
      var like='%'+q.replace(/[%_,()*\\]/g,' ')+'%';
      Promise.all([
        sb.from('candidates').select('id,full_name').ilike('full_name',like).limit(5),
        sb.from('positions').select('id,title').ilike('title',like).limit(5),
        sb.from('clients').select('id,name').ilike('name',like).limit(4)
      ]).then(function(r){
        if(my!==rs||!pal||pal.hidden)return;
        var add=[];
        (r[1].data||[]).forEach(function(p){add.push({t:p.title,k:'Position',run:function(){if(typeof openJob==='function')openJob(p.id)}})});
        (r[2].data||[]).forEach(function(c){add.push({t:c.name,k:'Client',run:function(){goClient(c)}})});
        (r[0].data||[]).forEach(function(c){add.push({t:c.full_name,k:'Candidate',run:function(){goCand(c)}})});
        if(!add.length)return;
        var keep=list.filter(function(x){return x.k==='Go to'||x.k==='Appearance'});
        list=keep.concat(add);if(sel>=list.length)sel=0;draw();
      }).catch(function(){});
    },220);
  }
  function run(i){var x=list[i];closePal();if(x)x.run()}
  function openPal(){
    if(!pal){pal=document.createElement('div');pal.id='wx4-pal';pal.hidden=true;pal.setAttribute('role','dialog');pal.setAttribute('aria-label','Command palette');
      pal.innerHTML='<div class="bx"><input type="text" placeholder="Search sections, candidates, positions, clients…" aria-label="Search"><ul></ul><div class="ft">↑↓ move · Enter open · Esc close</div></div>';
      document.body.appendChild(pal);
      pal.addEventListener('mousedown',function(e){if(e.target===pal)closePal()});
      pal.querySelector('input').addEventListener('input',function(e){sel=0;render(e.target.value)});
      pal.querySelector('input').addEventListener('keydown',function(e){
        if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,list.length-1);render(this.value)}
        else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);render(this.value)}
        else if(e.key==='Enter'){e.preventDefault();run(sel)}
        else if(e.key==='Escape'){e.preventDefault();closePal()}
      });
    }
    sel=0;pal.hidden=false;var i=pal.querySelector('input');i.value='';render('');i.focus();
  }
  function closePal(){if(pal)pal.hidden=true}
  document.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();pal&&!pal.hidden?closePal():openPal()}});

  function lum(c){var m=/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c||'');if(!m)return null;if(m[4]!==undefined&&+m[4]<.6)return null;return (0.2126*m[1]+0.7152*m[2]+0.0722*m[3])/255}
  function scan(){
    if(!isNight())return;
    var els=document.querySelectorAll('#view *,.modal *,[role=dialog] *');
    for(var i=0;i<els.length;i++){var e=els[i];if(e.classList.contains('wx4-keep')||e.closest('.wx4-keep')||e.closest('#wx4-pal'))continue;
      var r=e.offsetWidth;if(r<60||e.offsetHeight<28)continue;
      var cs=getComputedStyle(e),l=null;
      if(cs.backgroundImage&&cs.backgroundImage.indexOf('gradient')>-1){var m=/rgba?\([^)]*\)/.exec(cs.backgroundImage);l=m?lum(m[0]):null}
      else l=lum(cs.backgroundColor);
      if(l!==null&&l<.3)e.classList.add('wx4-keep')}
  }
  var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){bar();scan()},200)}).observe(document.body,{childList:true,subtree:true});
  bar();
})();
