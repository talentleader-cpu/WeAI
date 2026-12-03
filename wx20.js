/* wx20: Candidatos - nombres limpios y con la misma tipografia, seleccion masiva, boton "Invite to apply" (solo prepara mensajes, no envia nada) */
(function(){
  if(window.__wx20) return; window.__wx20=1;
  var sel={}; /* id -> {name,email,phone} */
  var css=
  '.ac-tbl td[data-k="Name"] b,.ac-nm{font-family:"Instrument Sans",system-ui,sans-serif!important;font-weight:650!important;font-size:14.5px!important;letter-spacing:0!important;text-transform:none!important;color:#12263a;line-height:1.25}'+
  '.ac-tbl td[data-k="Name"] .wx20-nm{display:inline-flex;align-items:center;gap:10px}'+
  '.ac-tbl tr.row td{vertical-align:middle}'+
  '.ac-tbl tr.row:hover td{background:#f6f9fe}'+
  '.ac-tbl tr.row.wx20-on td{background:#eaf1fb}'+
  '.ac-card{position:relative}'+
  '.ac-card.wx20-on{box-shadow:0 0 0 2px #275AAA inset;background:#f3f8ff}'+
  '.wx20-ck{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;flex:none;cursor:pointer}'+
  '.wx20-ck input{width:17px;height:17px;margin:0;accent-color:#275AAA;cursor:pointer}'+
  '.ac-card .wx20-ck{position:absolute;top:10px;right:10px;z-index:2;background:#fff;border-radius:6px;box-shadow:0 0 0 1px #d5dde8}'+
  '.wx20-pend{color:#8a99ac!important;font-style:italic;font-weight:500!important}'+
  '#wx20-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 12px;padding:9px 12px;border-radius:12px;background:#f4f7fb;border:1px solid #e1e8f1;font:600 13.5px "Instrument Sans",system-ui,sans-serif;color:#33475e}'+
  '#wx20-bar.on{background:#eaf1fb;border-color:#c9daf3;color:#1b3f78}'+
  '#wx20-bar label{display:inline-flex;align-items:center;gap:8px;cursor:pointer}'+
  '#wx20-bar input{width:17px;height:17px;accent-color:#275AAA;margin:0}'+
  '#wx20-bar .sp{flex:1}'+
  '#wx20-bar button{height:34px;border-radius:9px;border:1px solid #c9daf3;background:#fff;color:#1b3f78;font:600 13px "Instrument Sans",system-ui,sans-serif;padding:0 14px;cursor:pointer}'+
  '#wx20-bar button.p{background:#275AAA;border-color:#275AAA;color:#fff}'+
  '#wx20-bar button.p:hover{background:#1f4a8e}'+
  '#wx20-bar button[disabled]{opacity:.45;cursor:default}'+
  '.wx20-modal{position:fixed;inset:0;z-index:100000;background:rgba(10,25,45,.5);display:flex;align-items:center;justify-content:center;padding:16px}'+
  '.wx20-box{background:#fff;color:#12263a;border-radius:16px;max-width:620px;width:100%;max-height:92vh;overflow:auto;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,.3);font:500 14.5px/1.5 "Instrument Sans",system-ui,sans-serif}'+
  '.wx20-box h3{margin:0 0 4px;font:700 20px "Bricolage Grotesque","Instrument Sans",sans-serif}'+
  '.wx20-box .sub{color:#5c6f85;margin:0 0 16px;font-size:13.5px}'+
  '.wx20-box label.l{display:block;font:700 12px "Instrument Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#5c6f85;margin:14px 0 6px}'+
  '.wx20-box select,.wx20-box textarea{width:100%;box-sizing:border-box;border:1px solid #d5dde8;border-radius:10px;padding:10px 12px;font:500 14px "Instrument Sans",system-ui,sans-serif;color:#12263a;background:#fff}'+
  '.wx20-box textarea{min-height:130px;resize:vertical;line-height:1.45}'+
  '.wx20-box .note{margin-top:14px;padding:10px 12px;border-radius:10px;background:#fff7e6;border-left:3px solid #f2a93b;color:#7a4b00;font-size:13px}'+
  '.wx20-box .stats{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}'+
  '.wx20-box .stats span{background:#eef2f7;border-radius:99px;padding:3px 11px;font-size:12.5px;font-weight:600;color:#33475e}'+
  '.wx20-box .b{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;margin-top:20px}'+
  '.wx20-box button{height:38px;border-radius:10px;padding:0 18px;font:600 14px "Instrument Sans",sans-serif;cursor:pointer;border:1px solid #cfd8e4;background:#fff;color:#12263a}'+
  '.wx20-box button.p{background:#275AAA;border-color:#275AAA;color:#fff}'+
  '.wx20-box button[disabled]{opacity:.5;cursor:default}';
  var st=document.createElement('style'); st.id='wx20-css'; st.textContent=css; document.head.appendChild(st);

  /* ---- limpieza de nombres (solo visual; no toca la base de datos) ---- */
  var SMALL={de:1,del:1,la:1,las:1,los:1,el:1,y:1,e:1,da:1,do:1,dos:1,das:1,di:1,van:1,von:1,der:1,den:1,san:1,le:1,du:1};
  function capWord(w,first){
    var l=w.toLowerCase();
    if(/^(ii|iii|iv)$/.test(l)) return l.toUpperCase();
    if(!first&&SMALL[l]) return l;
    return l.replace(/(^|['’\-])(\p{L})/gu,function(m,a,b){return a+b.toUpperCase();});
  }
  function clean(raw){
    var s=String(raw==null?'':raw);
    if(/nombre\s+completo|full\s*name|^\s*n\/?a\s*$/i.test(s)) return '';
    s=s.replace(/\[[^\]]*\]/g,' ').replace(/\([^)]*\)/g,' ');
    s=s.replace(/[^\p{L}\p{M}\s'’.\-]/gu,' ');
    var t=s.split(/\s+/).filter(Boolean), out=[], i=0;
    while(i<t.length){
      if(/^\p{L}$/u.test(t[i])){ var j=i; while(j<t.length&&/^\p{L}$/u.test(t[j])) j++; if(j-i>=3){ out.push(t.slice(i,j).join('')); i=j; continue; } }
      out.push(t[i]); i++;
    }
    out=out.map(function(w){ w=w.replace(/^[.'’\-]+|[.'’\-]+$/g,function(m){return m.indexOf('.')>=0&&/\.$/.test(m)?'.':'';}); return w; }).filter(Boolean);
    var res=out.map(function(w,k){ if(/^\p{L}\.$/u.test(w)) return w.toUpperCase(); return capWord(w,k===0); }).join(' ').trim();
    return res.length>=2?res:'';
  }

  function rowsData(){ try{ return (typeof currentRows!=='undefined'&&currentRows)?currentRows:[]; }catch(e){ return []; } }
  function idxOf(el){ var m=(el.getAttribute('onclick')||'').match(/openDrawer\((\d+)/); return m?+m[1]:-1; }

  function decorate(el,isCard){
    el.setAttribute('data-wx20','1');
    var i=idxOf(el), d=rowsData()[i]; if(!d) return;
    var nmEl=isCard?el.querySelector('.ac-nm'):el.querySelector('td[data-k="Name"] b');
    if(nmEl){ var c=clean(d.full_name); nmEl.title=d.full_name||''; if(c){ nmEl.textContent=c; } else { nmEl.textContent=d.email?d.email.split('@')[0]:'No name'; nmEl.classList.add('wx20-pend'); } }
    var lab=document.createElement('label'); lab.className='wx20-ck'; lab.title='Select';
    var cb=document.createElement('input'); cb.type='checkbox'; cb.checked=!!sel[d.id]; lab.appendChild(cb);
    lab.addEventListener('click',function(e){ e.stopPropagation(); });
    cb.addEventListener('change',function(){ if(cb.checked) sel[d.id]={name:clean(d.full_name)||'',email:d.email||'',phone:d.phone||''}; else delete sel[d.id]; el.classList.toggle('wx20-on',cb.checked); upd(); });
    el.classList.toggle('wx20-on',!!sel[d.id]);
    if(isCard){ el.appendChild(lab); }
    else { var td=el.querySelector('td[data-k="Name"]'); if(td&&nmEl){ var w=document.createElement('span'); w.className='wx20-nm'; td.insertBefore(w,nmEl); w.appendChild(lab); w.appendChild(nmEl); } }
  }

  function count(){ return Object.keys(sel).length; }
  function bar(){
    var b=document.getElementById('wx20-bar'); if(b) return b;
    var host=document.getElementById('acBody'); if(!host||!host.parentElement) return null;
    b=document.createElement('div'); b.id='wx20-bar';
    b.innerHTML='<label><input type="checkbox" id="wx20-all"> Select this page</label><span class="n" id="wx20-n">No candidates selected</span><span class="sp"></span><button type="button" id="wx20-clr" disabled>Clear</button><button type="button" id="wx20-inv" class="p" disabled>Invite to apply...</button>';
    host.parentElement.insertBefore(b,host);
    b.querySelector('#wx20-all').onchange=function(e){ var on=e.target.checked; [].forEach.call(document.querySelectorAll('#acBody .wx20-ck input'),function(cb){ if(cb.checked!==on){ cb.checked=on; cb.dispatchEvent(new Event('change')); } }); };
    b.querySelector('#wx20-clr').onclick=function(){ sel={}; [].forEach.call(document.querySelectorAll('#acBody .wx20-ck input'),function(cb){cb.checked=false;}); [].forEach.call(document.querySelectorAll('#acBody .wx20-on'),function(e){e.classList.remove('wx20-on');}); upd(); };
    b.querySelector('#wx20-inv').onclick=openInvite;
    return b;
  }
  function upd(){
    var b=bar(); if(!b) return; var n=count();
    b.classList.toggle('on',n>0);
    b.querySelector('#wx20-n').textContent=n?(n+' selected'):'No candidates selected';
    b.querySelector('#wx20-clr').disabled=!n; b.querySelector('#wx20-inv').disabled=!n;
    var cbs=document.querySelectorAll('#acBody .wx20-ck input'), on=0; [].forEach.call(cbs,function(c){ if(c.checked) on++; });
    var all=b.querySelector('#wx20-all'); all.checked=cbs.length>0&&on===cbs.length; all.indeterminate=on>0&&on<cbs.length;
  }

  /* ---- Invitar a aplicar: prepara mensajes; NO envia nada ---- */
  function esc(t){ var d=document.createElement('div'); d.textContent=t; return d.innerHTML; }
  function first(n){ return (n||'').split(' ')[0]||''; }
  async function openInvite(){
    var people=Object.keys(sel).map(function(k){ var p=sel[k]; return {id:k,name:p.name,email:p.email,phone:p.phone}; });
    if(!people.length) return;
    var m=document.createElement('div'); m.className='wx20-modal';
    m.innerHTML='<div class="wx20-box"><h3>Invite to apply</h3><p class="sub">Prepare invitations for the selected candidates. Nothing is sent from here.</p><div class="stats"><span>'+people.length+' selected</span><span>'+people.filter(function(p){return p.phone}).length+' with phone</span><span>'+people.filter(function(p){return p.email}).length+' with email</span></div><label class="l">Active position</label><select id="wx20-pos"><option value="">Loading positions...</option></select><label class="l">Message (use {nombre} and {puesto})</label><textarea id="wx20-msg"></textarea><div class="note">Review the message and the list first. Copy it or download the CSV and send from WhatsApp or Gmail only after you approve it.</div><div class="b"><button type="button" class="x">Close</button><button type="button" id="wx20-csv" disabled>Download CSV</button><button type="button" class="p" id="wx20-copy" disabled>Copy messages</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click',function(e){ if(e.target===m) m.remove(); });
    m.querySelector('.x').onclick=function(){ m.remove(); };
    var sp=m.querySelector('#wx20-pos'), ta=m.querySelector('#wx20-msg');
    ta.value='Hola {nombre}, te escribimos de Wexpand. Tenemos una vacante de {puesto} que creemos que puede interesarte. Si quieres participar, entra a careerspipeline.wexpandmx.com, elige la vacante «{puesto}» y presiona "Aplicar". Quedamos atentos, ¡gracias!';
    try{
      var r=await sb.from('positions').select('id,title').eq('status','open').order('created_at',{ascending:false});
      var list=(r&&r.data)||[]; sp.innerHTML='<option value="">Choose a position...</option>'+list.map(function(p){return '<option value="'+p.id+'">'+esc(p.title)+'</option>';}).join('');
    }catch(e){ sp.innerHTML='<option value="">Could not load positions</option>'; }
    function lines(){
      var opt=sp.options[sp.selectedIndex]; var title=sp.value?opt.text:'';
      return people.map(function(p){ return {p:p,msg:ta.value.split('{nombre}').join(first(p.name)||'').split('{puesto}').join(title)}; });
    }
    function ready(){ var ok=!!sp.value&&ta.value.trim().length>10; m.querySelector('#wx20-csv').disabled=!ok; m.querySelector('#wx20-copy').disabled=!ok; }
    sp.onchange=ready; ta.oninput=ready;
    m.querySelector('#wx20-copy').onclick=function(){
      var txt=lines().map(function(x){ return x.p.name+' | '+(x.p.phone||x.p.email||'')+'\n'+x.msg; }).join('\n\n');
      try{ navigator.clipboard.writeText(txt).then(function(){ var b=m.querySelector('#wx20-copy'); b.textContent='Copied'; setTimeout(function(){b.textContent='Copy messages';},1500); }); }catch(e){ ta.value=txt; }
    };
    m.querySelector('#wx20-csv').onclick=function(){
      function q(v){ return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'; }
      var csv='name,email,phone,message\n'+lines().map(function(x){ return [x.p.name,x.p.email,x.p.phone,x.msg].map(q).join(','); }).join('\n');
      var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'})); a.download='invitaciones.csv'; document.body.appendChild(a); a.click(); a.remove();
    };
  }

  function scan(){
    var host=document.getElementById('acBody'); var b=document.getElementById('wx20-bar');
    if(!host||!host.offsetParent){ if(b) b.style.display='none'; return; }
    bar(); b=document.getElementById('wx20-bar'); if(b) b.style.display='';
    var rows=host.querySelectorAll('tr.row:not([data-wx20])'), cards=host.querySelectorAll('.ac-card:not([data-wx20])');
    [].forEach.call(rows,function(r){ decorate(r,false); });
    [].forEach.call(cards,function(c){ decorate(c,true); });
    if(rows.length||cards.length) upd();
  }
  setInterval(function(){ try{scan();}catch(e){ console.log('wx20',e); } },600);
  try{scan();}catch(e){}
})();
