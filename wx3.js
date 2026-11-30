/* WeAI design layer 3: collapsible sidebar sections + "river" of people per stage on the pipeline. Read-only on app data; only regroups existing nodes and adds one SVG. */
(function(){
  if(window.__wx3)return;window.__wx3=1;
  var css=
  '#nav .wx3-grp{display:flex;align-items:center;gap:6px;width:100%;background:none;border:0;border-radius:8px;padding:12px 12px 4px;margin:2px 0 0;color:rgba(255,255,255,.55);font:600 10.5px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;text-align:left;cursor:pointer}'+
  '#nav .wx3-grp:hover{color:#fff}'+
  '#nav .wx3-grp svg{margin-left:auto;transition:transform .2s}'+
  '#nav .wx3-grp[aria-expanded="false"] svg{transform:rotate(-90deg)}'+
  '#nav .wx3-grp .wx3-dot{display:none;width:7px;height:7px;border-radius:50%;background:#F07E2E;margin-left:auto}'+
  '#nav .wx3-grp.here .wx3-dot{display:block}#nav .wx3-grp.here .wx3-dot+svg{margin-left:0}'+
  '#nav .wx3-grp .wx3-bd{display:none;margin-left:auto;background:#F07E2E;color:#fff;border-radius:99px;padding:0 7px;font-size:11px}'+
  '#nav .wx3-grp.has-bd .wx3-bd{display:inline-block}#nav .wx3-grp.has-bd .wx3-bd+.wx3-dot,#nav .wx3-grp.has-bd .wx3-bd~svg{margin-left:0}'+
  '#nav .wx3-gi[hidden]{display:none!important}#nav .wx3-gi{display:flex;flex-direction:column;gap:2px}'+
  '#wx3-river{background:#fff;border:1px solid #e4ecf2;border-radius:16px;padding:12px 16px 6px;margin:0 0 14px;box-shadow:0 1px 2px rgba(15,34,51,.05)}'+
  '#wx3-river .wx3-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}'+
  '#wx3-river .wx3-t{font:700 14px "Bricolage Grotesque","Segoe UI",system-ui,sans-serif;color:#0f2233}'+
  '#wx3-river .wx3-s{font:500 11px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#5a6b78}'+
  '#wx3-river .wx3-sc{overflow-x:auto}#wx3-river svg{display:block;width:100%;min-width:560px;height:auto}'+
  '#wx3-river .nd{cursor:pointer}#wx3-river .nd rect{fill:#0f2233;transition:fill .2s}#wx3-river .nd:hover rect,#wx3-river .nd.on rect{fill:#F07E2E}'+
  '#wx3-river .nd .n{font:800 19px "Bricolage Grotesque","Segoe UI",system-ui,sans-serif;fill:#0f2233}'+
  '#wx3-river .nd .l{font:600 10px "Instrument Sans","Segoe UI",system-ui,sans-serif;fill:#5a6b78}'+
  '.pcol.wx3-dim{opacity:.4;transition:opacity .2s}';
  var st=document.createElement('style');st.id='wx3-css';st.textContent=css;document.head.appendChild(st);

  var open={};try{open=JSON.parse(localStorage.getItem('wx3-nav')||'{}')}catch(e){}
  var GROUPS=[{k:'Insight',names:['Clients','Analytics','KPIs','AI']},{k:'Help & settings',names:['Support','Settings']}];
  var busy=false;
  function label(it){var l=it.querySelector('.lbl');return l?l.textContent.trim():''}
  function mark(){
    var n=document.getElementById('nav');if(!n)return;
    Array.prototype.forEach.call(n.querySelectorAll('.wx3-grp'),function(h){
      var w=n.querySelector('.wx3-gi[data-g="'+h.getAttribute('data-g')+'"]');if(!w)return;
      var closed=w.hidden,act=w.querySelector('.item.active'),b=w.querySelector('.badge');
      h.classList.toggle('here',!!(closed&&act));
      var bd=h.querySelector('.wx3-bd');bd.textContent=b?b.textContent.trim():'';
      h.classList.toggle('has-bd',!!(closed&&b));
    });
  }
  function group(){
    var n=document.getElementById('nav');if(!n)return;
    var items=Array.prototype.filter.call(n.children,function(e){return e.classList&&e.classList.contains('item')});
    if(!items.length){mark();return}
    busy=true;
    GROUPS.forEach(function(g){
      var its=items.filter(function(it){return g.names.indexOf(label(it))>-1});
      if(!its.length)return;
      var o=open[g.k]!==false,hd=document.createElement('button');
      hd.type='button';hd.className='wx3-grp';hd.setAttribute('data-g',g.k);hd.setAttribute('aria-expanded',o?'true':'false');
      hd.innerHTML='<span>'+g.k+'</span><b class="wx3-bd"></b><i class="wx3-dot"></i><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var w=document.createElement('div');w.className='wx3-gi';w.setAttribute('data-g',g.k);if(!o)w.hidden=true;
      n.insertBefore(hd,its[0]);n.insertBefore(w,its[0]);
      its.forEach(function(it){w.appendChild(it)});
    });
    mark();busy=false;
  }
  document.addEventListener('click',function(e){
    var h=e.target.closest&&e.target.closest('#nav .wx3-grp');if(!h)return;
    var k=h.getAttribute('data-g'),w=document.querySelector('#nav .wx3-gi[data-g="'+k+'"]');if(!w)return;
    w.hidden=!w.hidden;open[k]=!w.hidden;h.setAttribute('aria-expanded',w.hidden?'false':'true');
    try{localStorage.setItem('wx3-nav',JSON.stringify(open))}catch(x){}
    mark();
  });

  /* river */
  var focus=-1;
  function split(s){if(s.length<=10)return [s];var m=s.length/2,best=-1,i;for(i=0;i<s.length;i++){if(s[i]===' '&&(best<0||Math.abs(i-m)<Math.abs(best-m)))best=i}return best<0?[s]:[s.slice(0,best),s.slice(best+1)]}
  function river(){
    var old=document.getElementById('wx3-river'),first=document.querySelector('#view .pcol');
    if(!first){if(old)old.remove();return}
    var board=first.parentElement,allc=Array.prototype.filter.call(board.children,function(e){return e.classList.contains('pcol')}),cols=allc.filter(function(c){var n=c.querySelector('.pcol-h .nm');return !(n&&/^all\b/i.test(n.textContent.trim()))});
    var d=cols.map(function(c){var h=c.querySelector('.pcol-h'),nm=h&&h.querySelector('.nm'),ct=h&&h.querySelector('.cnt');return {n:nm?nm.textContent.trim():'',c:ct?(parseInt(ct.textContent,10)||0):0}});
    if(d.length<2)return;
    var sig=JSON.stringify(d)+'|'+focus;
    cols.forEach(function(c,i){c.classList.toggle('wx3-dim',focus>=0&&focus!==i)});
    if(old&&old.getAttribute('data-sig')===sig)return;
    var W=1000,nw=14,x0=16,step=(W-32-nw)/(d.length-1),mx=Math.max.apply(null,d.map(function(x){return x.c}).concat([1])),sc=70/mx,nodes=d.map(function(x,i){return {x:x0+i*step,h:x.c?Math.max(x.c*sc,7):3,cy:112+Math.sin(i*.95+.4)*14,d:x}});
    var o='<defs><linearGradient id="wx3g" x1="0" x2="1"><stop offset="0" stop-color="#0653A1"/><stop offset="1" stop-color="#00A0C1"/></linearGradient></defs>',i;
    for(i=0;i<nodes.length-1;i++){var a=nodes[i],b=nodes[i+1],h=Math.min(a.h,b.h),xa=a.x+nw,xb=b.x,xm=(xa+xb)/2;
      o+='<path d="M'+xa+' '+(a.cy-h/2)+'C'+xm+' '+(a.cy-h/2)+' '+xm+' '+(b.cy-h/2)+' '+xb+' '+(b.cy-h/2)+'L'+xb+' '+(b.cy+h/2)+'C'+xm+' '+(b.cy+h/2)+' '+xm+' '+(a.cy+h/2)+' '+xa+' '+(a.cy+h/2)+'Z" fill="url(#wx3g)" opacity=".5"/>'}
    nodes.forEach(function(n,i){var an=i===0?'start':i===nodes.length-1?'end':'middle',tx=i===0?n.x:i===nodes.length-1?n.x+nw:n.x+nw/2,ls=split(n.d.n);
      o+='<g class="nd'+(focus===i?' on':'')+'" data-i="'+i+'" tabindex="0" role="button" aria-label="'+n.d.n.replace(/"/g,'')+': '+n.d.c+'"><rect x="'+n.x+'" y="'+(n.cy-n.h/2)+'" width="'+nw+'" height="'+n.h+'" rx="5"/><text class="n" x="'+tx+'" y="24" text-anchor="'+an+'">'+n.d.c+'</text>'+ls.map(function(t,j){return '<text class="l" x="'+tx+'" y="'+(40+j*12)+'" text-anchor="'+an+'">'+t.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</text>'}).join('')+'</g>'});
    var html='<div class="wx3-h"><span class="wx3-t">The river</span><span class="wx3-s">'+(focus<0?'Click a stage to focus it':'Focused: '+d[focus].n)+'</span></div><div class="wx3-sc"><svg viewBox="0 0 1000 160" role="group" aria-label="Candidates per stage">'+o+'</svg></div>';
    if(!old){old=document.createElement('div');old.id='wx3-river';board.parentElement.insertBefore(old,board)}
    old.setAttribute('data-sig',sig);old.innerHTML=html;
  }
  document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('#wx3-river .nd');if(!g)return;var i=+g.getAttribute('data-i');focus=focus===i?-1:i;river()});
  document.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var g=e.target.closest&&e.target.closest('#wx3-river .nd');if(!g)return;e.preventDefault();var i=+g.getAttribute('data-i');focus=focus===i?-1:i;river()});

  var t=null;
  function tick(){clearTimeout(t);t=setTimeout(function(){try{group();river()}catch(e){}},120)}
  new MutationObserver(function(){if(!busy)tick()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  tick();
})();
