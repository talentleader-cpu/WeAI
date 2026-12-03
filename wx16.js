/* wx16: notificaciones ordenadas + alineacion de tarjetas KPI/funnel */
(function(){
  if(window.__wx16) return; window.__wx16=1;
  function css(){
    if(document.getElementById('wx16-css')) return;
    var s=document.createElement('style'); s.id='wx16-css';
    s.textContent=
    '.wx16{display:flex;flex-direction:column;gap:9px;margin-top:6px}'+
    '.wx16-sub{font-size:13px;line-height:1.35;color:#64748b}'+
    '.wx16-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}'+
    '.wx16-bar{flex:1 1 140px;max-width:260px;height:6px;border-radius:99px;background:#e2e8f0;overflow:hidden}'+
    '.wx16-bar i{display:block;height:100%;background:#2f9e6b;border-radius:99px}'+
    '.wx16-bar.part i{background:#3b5bdb}'+
    '.wx16-pg{font-size:12.5px;font-weight:600;color:#334155;font-variant-numeric:tabular-nums}'+
    '.wx16-st{font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:99px;background:#e6f6ee;color:#1c7a57}'+
    '.wx16-st.w{background:#fff4e0;color:#9a5b00}'+
    '.wx16-date{margin-left:auto;font-size:12px;color:#94a3b8;white-space:nowrap}'+
    '.wx16-note{font-size:12.5px;line-height:1.45;color:#7a4b00;background:#fff7e6;border-left:3px solid #f2a93b;border-radius:6px;padding:7px 10px}'+
    '.wx16-note.c{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
    '.wx16-tg{align-self:flex-start;border:1px solid #d6dbe6;background:#fff;color:#334155;border-radius:8px;font-size:12.5px;font-weight:600;padding:5px 10px;cursor:pointer}'+
    '.wx16-tg:hover{background:#eef2fb}'+
    '.wx16-ppl{display:none;flex-wrap:wrap;gap:6px}'+
    '.wx16.o .wx16-ppl{display:flex}'+
    '.wx16-chip{font-size:12.5px;color:#1e293b;background:#eef2f7;border-radius:99px;padding:3px 10px;white-space:nowrap}'+
    '.wx16-chip small{color:#64748b;font-size:11.5px;margin-left:4px}'+
    '.wx16-more{align-self:flex-start;background:none;border:0;color:#3b5bdb;font-size:12.5px;font-weight:600;cursor:pointer;padding:0}'+
    '.kp-tile{display:grid;grid-template-rows:auto auto 1fr;align-content:start}'+
    '.kp-tile .l{min-height:33px;display:flex;align-items:flex-start}'+
    '.kp-tile .n,.kp-tile .s{align-self:start}'+
    '.kp-fr .v{min-height:36px;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;text-align:right}';
    document.head.appendChild(s);
  }
  function esc(t){ var d=document.createElement('div'); d.textContent=t; return d.innerHTML; }
  function splitNames(list){
    var out=[], cur='', depth=0;
    for(var i=0;i<list.length;i++){ var ch=list[i];
      if(ch==='(') depth++; if(ch===')') depth--;
      if(ch===','&&depth===0){ out.push(cur.trim()); cur=''; } else cur+=ch;
    }
    if(cur.trim()) out.push(cur.trim());
    return out.map(function(n){ var m=n.match(/^(.*?)\s*\(([^)]*)\)\s*$/); return m?{n:m[1].replace(/\s+\.$/,'').trim(),c:m[2].replace(/^all\s+/i,'')}:{n:n,c:''}; }).filter(function(p){return p.n});
  }
  function build(body){
    var text=(body.textContent||'').replace(/\s+/g,' ').trim(), date='';
    var dm=text.match(/\s·\s([A-Z][a-z]{2} \d{1,2}, \d{4})\s*$/); if(dm){ date=dm[1]; text=text.slice(0,dm.index).trim(); }
    text=text.replace(/You can see each person.s response status[^(]*\([^)]*\)\.?/,'').trim();
    var people=[], pm=text.match(/Contacted today:\s*([\s\S]*?\))\.(?:\s|$)/);
    if(pm){ people=splitNames(pm[1]); text=text.replace(pm[0],' ').trim(); }
    var pg=null, gm=text.match(/Progress:\s*(\d+)\s*\/\s*(\d+)\s*(?:\(([^)]*)\))?\.?/);
    var sub='';
    if(gm){ pg={a:+gm[1],b:+gm[2],s:gm[3]||''}; sub=text.slice(0,gm.index).trim().replace(/\.$/,''); text=text.slice(gm.index+gm[0].length).trim(); }
    var notes=text.replace(/\s+/g,' ').trim();
    if(!pg && !people.length && notes.length<140) return null;
    var h='<div class="wx16'+(people.length?'':' np')+'">';
    if(sub) h+='<div class="wx16-sub">'+esc(sub)+'</div>';
    if(pg||date){
      h+='<div class="wx16-row">';
      if(pg){ var pct=pg.b?Math.round(pg.a*100/pg.b):0, done=pg.a>=pg.b;
        h+='<div class="wx16-bar'+(done?'':' part')+'"><i style="width:'+pct+'%"></i></div><span class="wx16-pg">'+pg.a+'/'+pg.b+'</span>';
        h+='<span class="wx16-st'+(done?'':' w')+'">'+esc(done?'Completada':(pg.s||'En curso'))+'</span>'; }
      if(date) h+='<span class="wx16-date">'+esc(date)+'</span>';
      h+='</div>';
    }
    if(notes){ h+='<div class="wx16-note c" data-n="1">'+esc(notes)+'</div>'; if(notes.length>150) h+='<button class="wx16-more" type="button">Ver nota completa</button>'; }
    if(people.length){
      h+='<button class="wx16-tg" type="button" data-n="'+people.length+'">Ver las '+people.length+' personas contactadas ▾</button><div class="wx16-ppl">';
      people.forEach(function(p){ h+='<span class="wx16-chip">'+esc(p.n)+(p.c?'<small>'+esc(p.c)+'</small>':'')+'</span>'; });
      h+='</div>';
    }
    return h+'</div>';
  }
  function scan(){
    css();
    var btn=document.getElementById('bellAll'); if(!btn) return;
    var panel=btn.parentElement&&btn.parentElement.parentElement; if(!panel) return;
    panel.querySelectorAll('div').forEach(function(it){
      if(it.getAttribute('data-wx16')||it.children.length!==2) return;
      var t=it.children[0], b=it.children[1];
      if(t.tagName!=='DIV'||b.tagName!=='DIV'||b.children.length) return;
      if(!/·\s[A-Z][a-z]{2} \d{1,2}, \d{4}\s*$/.test(b.textContent||'')) return;
      it.setAttribute('data-wx16','1');
      var h=build(b); if(!h) return;
      b.style.display='none';
      var w=document.createElement('div'); w.innerHTML=h; it.appendChild(w.firstChild);
    });
  }
  document.addEventListener('click',function(e){
    var tg=e.target.closest&&e.target.closest('.wx16-tg'), mo=e.target.closest&&e.target.closest('.wx16-more');
    if(tg){ e.stopPropagation(); var w=tg.parentElement, o=w.classList.toggle('o'); tg.textContent=o?'Ocultar personas ▴':'Ver las '+tg.getAttribute('data-n')+' personas contactadas ▾'; }
    if(mo){ e.stopPropagation(); var n=mo.parentElement.querySelector('.wx16-note'), c=n.classList.toggle('c'); mo.textContent=c?'Ver nota completa':'Ver menos'; }
  },true);
  var tm=null, obs=new MutationObserver(function(){ clearTimeout(tm); tm=setTimeout(function(){ obs.disconnect(); try{scan();}catch(e){} obs.observe(document.body,{childList:true,subtree:true}); },120); });
  obs.observe(document.body,{childList:true,subtree:true}); scan();
})();
