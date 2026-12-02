/* wx14: columnas movibles (arrastrar) y fijables (pin) en las tablas de candidatos (Jobs y Base de datos) */
(function(){
  if(window.__wx14) return; window.__wx14=1;
  var KEY='wx14-cols-v1', st={}, canon={}, drag=null, busy=false, timer=null;
  try{ st=JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ st={}; }
  function save(){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
  function css(){
    if(document.getElementById('wx14-css')) return;
    var s=document.createElement('style'); s.id='wx14-css';
    s.textContent=
    '.wx14-wrap{overflow-x:auto;max-width:100%}'+
    'table.ltable{min-width:720px}'+
    'table.ltable .lc-name{min-width:190px}table.ltable .lc-stage{min-width:150px}table.ltable .lc-loc{min-width:120px}table.ltable .lc-sal{min-width:110px}'+
    'th.wx14-h{cursor:grab;user-select:none;position:relative;white-space:nowrap}'+
    'th.wx14-h:active{cursor:grabbing}'+
    'th.wx14-h .wx14-pin{display:inline-flex;vertical-align:middle;margin-left:6px;width:18px;height:18px;align-items:center;justify-content:center;border-radius:5px;opacity:.3;cursor:pointer;color:inherit}'+
    'th.wx14-h:hover .wx14-pin{opacity:.75}'+
    'th.wx14-h .wx14-pin:hover{background:rgba(59,91,219,.14);opacity:1}'+
    'th.wx14-h .wx14-pin.on{opacity:1;color:#3b5bdb}'+
    'th.wx14-h .wx14-pin svg{width:12px;height:12px;display:block}'+
    'th.wx14-dl{box-shadow:inset 3px 0 0 #3b5bdb}th.wx14-dr{box-shadow:inset -3px 0 0 #3b5bdb}'+
    'th.wx14-dg{opacity:.45}'+
    '.wx14-pc{position:sticky;z-index:2;background:#fff}'+
    'th.wx14-pc{z-index:3;background:#f7f9fc}'+
    'tr:hover>td.wx14-pc{background:#f3f6fd}'+
    'tr.wx13-act td.wx14-pc{background:#e6ecfb!important}'+
    '.wx14-pl{box-shadow:2px 0 0 #d6dbe6,7px 0 10px -6px rgba(15,23,42,.28)}'+
    '.wx14-reset{display:block;margin:0 0 6px auto;border:0;background:none;color:#3b5bdb;font-size:12px;cursor:pointer;padding:2px 4px}'+
    '.wx14-reset:hover{text-decoration:underline}';
    document.head.appendChild(s);
  }
  var PIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 3h6l-1 7 3 3v2H7v-2l3-3z"/></svg>';
  function tkey(t){ return t.classList.contains('ltable')?'jobs':'db'; }
  function tag(t,key){
    var head=t.tHead&&t.tHead.rows[0]; if(!head) return false;
    var ths=Array.prototype.slice.call(head.cells);
    if(!ths.some(function(h){return h.hasAttribute('data-k')})){
      var seen={}, ks=ths.map(function(h){ var l=h.textContent.trim().replace(/\s+/g,' ')||'__act'; if(seen[l]){ seen[l]++; l=l+'#'+seen[l]; } else seen[l]=1; return l; });
      canon[key]=ks; ths.forEach(function(h,i){ h.setAttribute('data-k',ks[i]); });
    }
    var cn=canon[key]; if(!cn||cn.length!==ths.length) return false;
    Array.prototype.forEach.call(t.tBodies,function(tb){
      Array.prototype.forEach.call(tb.rows,function(tr){
        if(tr.cells.length!==cn.length) return;
        if(tr.cells[0].hasAttribute('data-k')) return;
        Array.prototype.forEach.call(tr.cells,function(c,i){ c.setAttribute('data-k',cn[i]); });
      });
    });
    return true;
  }
  function desired(key){
    var cn=canon[key], s=st[key]||{};
    var order=(s.order||[]).filter(function(k){return cn.indexOf(k)>=0});
    cn.forEach(function(k){ if(order.indexOf(k)<0) order.push(k); });
    var pin=(s.pinned||[]).filter(function(k){return cn.indexOf(k)>=0});
    var act=order.filter(function(k){return k==='__act'});
    var rest=order.filter(function(k){return k!=='__act'});
    var p=rest.filter(function(k){return pin.indexOf(k)>=0}), u=rest.filter(function(k){return pin.indexOf(k)<0});
    return {list:p.concat(u,act), pinned:p, rest:rest};
  }
  function reorderRow(tr,list){
    var cells=Array.prototype.slice.call(tr.cells);
    var cur=cells.map(function(c){return c.getAttribute('data-k')});
    if(cur.join('|')===list.join('|')) return;
    var map={}; cells.forEach(function(c){ map[c.getAttribute('data-k')]=c; });
    var fr=document.createDocumentFragment();
    list.forEach(function(k){ if(map[k]) fr.appendChild(map[k]); });
    tr.appendChild(fr);
  }
  function decorate(t,key,d){
    var head=t.tHead.rows[0];
    Array.prototype.forEach.call(head.cells,function(th){
      var k=th.getAttribute('data-k');
      if(k==='__act'||!k) return;
      th.classList.add('wx14-h'); th.draggable=true;
      var b=th.querySelector('.wx14-pin');
      if(!b){ b=document.createElement('span'); b.className='wx14-pin'; b.innerHTML=PIN; b.title='Fijar columna a la izquierda'; th.appendChild(b); }
      b.classList.toggle('on',d.pinned.indexOf(k)>=0);
      b.title=d.pinned.indexOf(k)>=0?'Quitar columna fija':'Fijar columna a la izquierda';
    });
  }
  function sticky(t,d){
    var head=t.tHead.rows[0], left=0, lastPinned=d.pinned[d.pinned.length-1];
    var lefts={};
    d.pinned.forEach(function(k){
      var th=head.querySelector('th[data-k="'+k.replace(/"/g,'\\"')+'"]'); lefts[k]=left; left+=th?th.offsetWidth:0;
    });
    var rows=[head].concat(Array.prototype.slice.call(t.querySelectorAll('tbody tr')));
    rows.forEach(function(tr){
      Array.prototype.forEach.call(tr.cells,function(c){
        var k=c.getAttribute('data-k'); if(k===null) return;
        if(lefts.hasOwnProperty(k)){ c.classList.add('wx14-pc'); c.style.left=lefts[k]+'px'; c.classList.toggle('wx14-pl',k===lastPinned); }
        else { c.classList.remove('wx14-pc','wx14-pl'); if(c.style.left) c.style.left=''; }
      });
    });
  }
  function resetBtn(t,key){
    var w=t.parentElement; if(!w) return;
    var prev=w.previousElementSibling, has=prev&&prev.classList&&prev.classList.contains('wx14-reset');
    var custom=!!(st[key]&&((st[key].order&&st[key].order.length)||(st[key].pinned&&st[key].pinned.length)));
    if(custom&&!has){ var b=document.createElement('button'); b.className='wx14-reset'; b.type='button'; b.textContent='↺ Restablecer columnas'; b.onclick=function(){ delete st[key]; save(); scan(true); }; w.parentNode.insertBefore(b,w); }
    else if(!custom&&has){ prev.parentNode.removeChild(prev); }
  }
  function apply(t){
    var key=tkey(t); if(!tag(t,key)) return;
    t.parentElement.classList.add('wx14-wrap');
    var d=desired(key);
    reorderRow(t.tHead.rows[0],d.list);
    Array.prototype.forEach.call(t.tBodies,function(tb){ Array.prototype.forEach.call(tb.rows,function(tr){ if(tr.cells.length===d.list.length && tr.cells[0].hasAttribute('data-k')) reorderRow(tr,d.list); }); });
    decorate(t,key,d); sticky(t,d); resetBtn(t,key);
  }
  function scan(){
    if(busy) return; busy=true; css();
    try{ Array.prototype.forEach.call(document.querySelectorAll('table.ltable, table:has(a.cv)'),function(t){ apply(t); }); }catch(e){}
    busy=false;
  }
  function sched(){ clearTimeout(timer); timer=setTimeout(function(){ obs.disconnect(); scan(); obs.observe(document.body,{childList:true,subtree:true}); },140); }
  var obs=new MutationObserver(sched);
  document.addEventListener('dragstart',function(e){
    var th=e.target.closest&&e.target.closest('th.wx14-h'); if(!th) return;
    var t=th.closest('table'); drag={key:tkey(t),k:th.getAttribute('data-k'),th:th};
    try{ e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('text/plain',drag.k); }catch(x){}
    setTimeout(function(){ th.classList.add('wx14-dg'); },0);
  });
  function clearMarks(){ document.querySelectorAll('.wx14-dl,.wx14-dr,.wx14-dg').forEach(function(x){ x.classList.remove('wx14-dl','wx14-dr','wx14-dg'); }); }
  document.addEventListener('dragover',function(e){
    if(!drag) return; var th=e.target.closest&&e.target.closest('th.wx14-h'); if(!th||th===drag.th||tkey(th.closest('table'))!==drag.key) return;
    e.preventDefault(); var r=th.getBoundingClientRect(), left=(e.clientX-r.left)<r.width/2;
    document.querySelectorAll('.wx14-dl,.wx14-dr').forEach(function(x){ x.classList.remove('wx14-dl','wx14-dr'); });
    th.classList.add(left?'wx14-dl':'wx14-dr');
  });
  document.addEventListener('drop',function(e){
    if(!drag) return; var th=e.target.closest&&e.target.closest('th.wx14-h'); if(!th||th===drag.th||tkey(th.closest('table'))!==drag.key){ clearMarks(); drag=null; return; }
    e.preventDefault();
    var r=th.getBoundingClientRect(), before=(e.clientX-r.left)<r.width/2, key=drag.key, src=drag.k, tgt=th.getAttribute('data-k');
    var d=desired(key), order=d.rest.filter(function(k){return k!==src});
    var i=order.indexOf(tgt); order.splice(before?i:i+1,0,src);
    var s=st[key]=st[key]||{}; s.order=order;
    var pin=(s.pinned||[]).filter(function(k){return k!==src});
    if(d.pinned.indexOf(tgt)>=0) pin.push(src);
    s.pinned=pin; save(); clearMarks(); drag=null; scan();
  });
  document.addEventListener('dragend',function(){ clearMarks(); drag=null; });
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.wx14-pin'); if(!b) return;
    e.preventDefault(); e.stopPropagation();
    var th=b.closest('th'), t=th.closest('table'), key=tkey(t), k=th.getAttribute('data-k');
    var s=st[key]=st[key]||{}; var pin=(s.pinned||[]).slice(), i=pin.indexOf(k);
    if(i>=0) pin.splice(i,1); else pin.push(k);
    s.pinned=pin; if(!s.order) s.order=desired(key).rest; save(); scan();
  },true);
  window.addEventListener('resize',sched);
  obs.observe(document.body,{childList:true,subtree:true}); sched();
})();
