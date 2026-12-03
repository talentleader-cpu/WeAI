/* wx19: Assessments - busqueda por nombre/posicion, filtro de estado, seleccion masiva para borrar, diseno de tabla y puntajes */
(function(){
  if(window.__wx19) return; window.__wx19=1;
  var Q='', ST='', sel={};
  var css=
  '.wx19-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 12px}'+
  '.wx19-search{position:relative;flex:1 1 280px;max-width:420px}'+
  '.wx19-search input{width:100%;box-sizing:border-box;height:40px;border:1px solid #d5dde8;border-radius:10px;padding:0 12px 0 36px;font:500 14px "Instrument Sans",system-ui,sans-serif;background:#fff;color:#12263a}'+
  '.wx19-search input:focus{outline:none;border-color:#275AAA;box-shadow:0 0 0 3px rgba(39,90,170,.15)}'+
  '.wx19-search svg{position:absolute;left:11px;top:11px;width:18px;height:18px;stroke:#7a8ba1;fill:none;stroke-width:2;stroke-linecap:round}'+
  '.wx19-bar select{height:40px;border:1px solid #d5dde8;border-radius:10px;padding:0 12px;font:500 14px "Instrument Sans",system-ui,sans-serif;background:#fff;color:#12263a}'+
  '.wx19-count{font:500 13px "Instrument Sans",system-ui,sans-serif;color:#5c6f85;margin-left:auto}'+
  '.wx19-sel{display:none;align-items:center;gap:12px;margin:0 0 12px;padding:10px 14px;border-radius:12px;background:#eaf1fb;border:1px solid #c9daf3;font:600 14px "Instrument Sans",system-ui,sans-serif;color:#1b3f78}'+
  '.wx19-sel.on{display:flex}'+
  '.wx19-sel button{height:34px;border-radius:9px;border:1px solid #c9daf3;background:#fff;color:#1b3f78;font:600 13px "Instrument Sans",system-ui,sans-serif;padding:0 14px;cursor:pointer}'+
  '.wx19-sel button.d{background:#c62f3b;border-color:#c62f3b;color:#fff;margin-left:auto}'+
  '.wx19-sel button.d:hover{background:#a82430}'+
  'table[data-wx19]{border-collapse:separate;border-spacing:0;width:100%}'+
  'table[data-wx19] thead th{position:sticky;top:0;background:#f4f7fb;font:700 12px "Instrument Sans",system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#5c6f85;padding:11px 12px;border-bottom:1px solid #dfe6ef;text-align:left;z-index:1}'+
  'table[data-wx19] tbody td{padding:12px;border-bottom:1px solid #eef2f7;vertical-align:middle;font-size:14px}'+
  'table[data-wx19] tbody tr:hover td{background:#f8fafd}'+
  'table[data-wx19] tbody tr.wx19-on td{background:#eaf1fb}'+
  'table[data-wx19] td:first-child,table[data-wx19] th:first-child{width:44px;text-align:center}'+
  'table[data-wx19] input[type=checkbox]{width:17px;height:17px;accent-color:#275AAA;cursor:pointer}'+
  '.wx19-score{display:inline-flex;align-items:center;justify-content:center;min-width:52px;height:28px;padding:0 10px;border-radius:99px;font:700 14px "Instrument Sans",system-ui,sans-serif;font-variant-numeric:tabular-nums}'+
  '.wx19-score.g{background:#e3f6ec;color:#16774f}.wx19-score.a{background:#fff2da;color:#9a5b00}.wx19-score.r{background:#fde6e8;color:#b02a37}.wx19-score.n{background:#eef2f7;color:#6b7c90}'+
  '.wx19-modal{position:fixed;inset:0;z-index:100000;background:rgba(10,25,45,.5);display:flex;align-items:center;justify-content:center;padding:16px}'+
  '.wx19-box{background:#fff;color:#12263a;border-radius:16px;max-width:440px;width:100%;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,.3);font:500 14.5px/1.5 "Instrument Sans",system-ui,sans-serif}'+
  '.wx19-box h3{margin:0 0 8px;font:700 19px "Bricolage Grotesque","Instrument Sans",sans-serif}'+
  '.wx19-box .b{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}'+
  '.wx19-box button{height:38px;border-radius:10px;padding:0 18px;font:600 14px "Instrument Sans",sans-serif;cursor:pointer;border:1px solid #cfd8e4;background:#fff;color:#12263a}'+
  '.wx19-box button.d{background:#c62f3b;border-color:#c62f3b;color:#fff}'+
  '.wx19-box button[disabled]{opacity:.6;cursor:default}';
  var st=document.createElement('style'); st.id='wx19-css'; st.textContent=css; document.head.appendChild(st);

  function findTable(){
    var ts=document.querySelectorAll('table');
    for(var i=0;i<ts.length;i++){ var t=ts[i]; if(!t.offsetParent||!t.tHead) continue;
      var h=(t.tHead.innerText||'').toLowerCase(); if(h.indexOf('candidate')>=0&&h.indexOf('score')>=0&&h.indexOf('position')>=0) return t; }
    return null;
  }
  function rowId(tr){ var b=tr.querySelector('button[onclick*="xhAiReport"],button[onclick*="xhAiResend"]'); if(!b) return null; var m=(b.getAttribute('onclick')||'').match(/'([0-9a-f-]{36})'/); return m?m[1]:null; }
  function apply(t){
    var rows=t.tBodies[0].rows, shown=0, q=Q.toLowerCase().trim();
    for(var i=0;i<rows.length;i++){ var r=rows[i], ok=true;
      if(q){ var c=r.cells; var hay=((c[1]?c[1].innerText:'')+' '+(c[2]?c[2].innerText:'')).toLowerCase(); ok=hay.indexOf(q)>=0; }
      if(ok&&ST){ var s=r.cells[4]?r.cells[4].innerText.trim():''; ok=(s===ST); }
      r.style.display=ok?'':'none'; if(ok) shown++; }
    var cnt=document.getElementById('wx19-count'); if(cnt) cnt.textContent=shown+' of '+rows.length+' assessments';
    updSel(t);
  }
  function selIds(){ return Object.keys(sel).filter(function(k){return sel[k]}); }
  function updSel(t){
    var n=selIds().length, bar=document.getElementById('wx19-sel'); if(!bar) return;
    bar.classList.toggle('on',n>0); bar.querySelector('.n').textContent=n+' selected';
    var rows=t.tBodies[0].rows; var vis=0, chk=0;
    for(var i=0;i<rows.length;i++){ var r=rows[i]; var id=rowId(r); r.classList.toggle('wx19-on',!!(id&&sel[id])); if(r.style.display!=='none'){ vis++; if(id&&sel[id]) chk++; } }
    var all=t.querySelector('th input'); if(all){ all.checked=vis>0&&chk===vis; all.indeterminate=chk>0&&chk<vis; }
  }
  function modal(title,msg,okLabel,cb){
    var m=document.createElement('div'); m.className='wx19-modal';
    m.innerHTML='<div class="wx19-box"><h3></h3><p style="margin:0"></p><div class="b"><button class="c">Cancel</button><button class="d"></button></div></div>';
    m.querySelector('h3').textContent=title; m.querySelector('p').textContent=msg; m.querySelector('.d').textContent=okLabel;
    m.querySelector('.c').onclick=function(){ m.remove(); };
    m.querySelector('.d').onclick=function(){ cb(m); };
    document.body.appendChild(m);
  }
  function toastMsg(s){ try{ if(typeof toast==='function') return toast(s); }catch(e){} }
  async function bulkDelete(t){
    var ids=selIds(); if(!ids.length) return;
    modal('Delete '+ids.length+' assessment'+(ids.length>1?'s':'')+'?','This permanently removes the selected assessments and their results. This cannot be undone.','Delete '+ids.length,async function(m){
      var b=m.querySelector('.d'); b.disabled=true; var done=0, fail=0;
      var queue=ids.slice();
      async function worker(){ while(queue.length){ var id=queue.shift(); try{ var r=await sb.rpc('delete_excel_assessment',{p_id:id}); if(r&&r.error) throw r.error; delete sel[id]; }catch(e){ fail++; } done++; b.textContent='Deleting '+done+'/'+ids.length+'...'; } }
      await Promise.all([worker(),worker(),worker()]);
      m.remove(); toastMsg(fail?('Deleted '+(ids.length-fail)+', '+fail+' failed'):('Deleted '+ids.length+' assessments'));
      try{ if(typeof renderAssessments==='function') await renderAssessments(); }catch(e){}
    });
  }
  function score(td){
    var v=parseFloat((td.textContent||'').replace('%','')); var s=document.createElement('span');
    s.className='wx19-score '+(isNaN(v)?'n':v>=70?'g':v>=40?'a':'r'); s.textContent=isNaN(v)?(td.textContent.trim()||'-'):td.textContent.trim(); td.textContent=''; td.appendChild(s);
  }
  function enhance(t){
    if(t.getAttribute('data-wx19')) return; t.setAttribute('data-wx19','1');
    var hr=t.tHead.rows[0]; var th=document.createElement('th'); var all=document.createElement('input'); all.type='checkbox'; all.title='Select all visible'; th.appendChild(all); hr.insertBefore(th,hr.firstChild);
    all.onchange=function(){ var rows=t.tBodies[0].rows; for(var i=0;i<rows.length;i++){ var r=rows[i]; if(r.style.display==='none') continue; var id=rowId(r); if(!id) continue; sel[id]=all.checked; var cb=r.querySelector('td input'); if(cb) cb.checked=all.checked; } updSel(t); };
    var rows=t.tBodies[0].rows;
    for(var i=0;i<rows.length;i++){ var r=rows[i]; var id=rowId(r); var td=document.createElement('td'); if(id){ var cb=document.createElement('input'); cb.type='checkbox'; cb.checked=!!sel[id]; (function(id,cb){ cb.onchange=function(){ sel[id]=cb.checked; updSel(t); }; })(id,cb); td.appendChild(cb); } r.insertBefore(td,r.firstChild);
      if(r.cells[3]) score(r.cells[3]); }
    var host=t.parentElement;
    if(!document.getElementById('wx19-bar')){
      var bar=document.createElement('div'); bar.id='wx19-bar'; bar.className='wx19-bar';
      bar.innerHTML='<div class="wx19-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" placeholder="Search by candidate, email or position..."></div><select><option value="">All statuses</option></select><span id="wx19-count" class="wx19-count"></span>';
      var sb2=document.createElement('div'); sb2.id='wx19-sel'; sb2.className='wx19-sel'; sb2.innerHTML='<span class="n">0 selected</span><button class="clr" type="button">Clear</button><button class="d" type="button">Delete selected</button>';
      host.insertBefore(sb2,t); host.insertBefore(bar,sb2);
      var inp=bar.querySelector('input'); inp.value=Q; inp.oninput=function(){ Q=inp.value; var tt=findTable(); if(tt) apply(tt); };
      var se=bar.querySelector('select'); se.onchange=function(){ ST=se.value; var tt=findTable(); if(tt) apply(tt); };
      sb2.querySelector('.clr').onclick=function(){ sel={}; var tt=findTable(); if(tt){ [].forEach.call(tt.querySelectorAll('input[type=checkbox]'),function(c){c.checked=false;}); updSel(tt);} };
      sb2.querySelector('.d').onclick=function(){ var tt=findTable(); if(tt) bulkDelete(tt); };
    }
    var se2=document.querySelector('#wx19-bar select'); var seen={}; var opts=[];
    for(var k=0;k<rows.length;k++){ var s=rows[k].cells[4]?rows[k].cells[4].innerText.trim():''; if(s&&!seen[s]){ seen[s]=1; opts.push(s); } }
    se2.innerHTML='<option value="">All statuses</option>'+opts.map(function(o){return '<option>'+o.replace(/</g,'&lt;')+'</option>';}).join(''); se2.value=ST;
    apply(t);
  }
  var tm=null;
  function scan(){ var t=findTable(); if(t&&!t.getAttribute('data-wx19')){ try{ enhance(t); }catch(e){ console.log('wx19',e); } } }
  var obs=new MutationObserver(function(){ clearTimeout(tm); tm=setTimeout(function(){ obs.disconnect(); try{scan();}catch(e){} obs.observe(document.body,{childList:true,subtree:true}); },150); });
  obs.observe(document.body,{childList:true,subtree:true}); scan(); setInterval(function(){ try{scan();}catch(e){} },1200);
})();
