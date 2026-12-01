/* WeAI design layer 10: live "Technical match" and "Market assistant" views (read-only; data from application_match and the market_insights() RPC). */
(function(){
  if(window.__wx10)return;window.__wx10=1;
  var HD='"Bricolage Grotesque","Instrument Sans",system-ui,sans-serif',BD='"Instrument Sans",system-ui,sans-serif',MN='"IBM Plex Mono",monospace';
  var css=
  '.wx10-live{background:#e6f6ee!important;color:#0b7a4a!important}'+
  '.wx10-open{margin-top:10px;align-self:flex-start;border:1.5px solid #0653A1;background:#fff;color:#0653A1;border-radius:10px;padding:7px 14px;font:700 12.5px '+BD+';cursor:pointer}.wx10-open:hover{background:#0653A1;color:#fff}'+
  '#wx10-ov{position:fixed;inset:0;z-index:100000;background:rgba(15,34,51,.5);display:flex;align-items:center;justify-content:center;padding:3vh 3vw}'+
  '#wx10-ov .bx{width:min(1040px,96vw);max-height:92vh;background:#fff;border-radius:22px;box-shadow:0 28px 90px rgba(7,24,40,.45);display:flex;flex-direction:column;overflow:hidden;font-family:'+BD+';color:#0f2233}'+
  '#wx10-ov .hd{display:flex;align-items:center;gap:14px;padding:18px 24px;background:linear-gradient(135deg,#00415E,#0653A1 72%,#00A0C1);color:#fff}'+
  '#wx10-ov .hd h2{margin:0;font:700 20px '+HD+';letter-spacing:-.01em;flex:1}#wx10-ov .hd small{display:block;font:500 12.5px '+BD+';opacity:.8;margin-top:3px}'+
  '#wx10-ov .x{width:36px;height:36px;border:0;border-radius:11px;background:rgba(255,255,255,.16);color:#fff;font-size:16px;cursor:pointer}#wx10-ov .x:hover{background:rgba(255,255,255,.3)}'+
  '#wx10-ov .bd{padding:22px 24px 26px;overflow:auto;background:#f6f9fc;display:flex;flex-direction:column;gap:18px}'+
  '#wx10-ov .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}'+
  '#wx10-ov .kpi{background:#fff;border:1px solid #e4ecf2;border-radius:16px;padding:14px 16px}'+
  '#wx10-ov .kpi b{display:block;font:700 26px '+HD+';color:#0653A1;letter-spacing:-.02em}#wx10-ov .kpi span{font:600 12px '+BD+';color:#5a6b78}'+
  '#wx10-ov .card{background:#fff;border:1px solid #e4ecf2;border-radius:18px;padding:16px 18px;width:100%;max-width:none;box-sizing:border-box;margin:0;flex:none}#wx10-ov .bd>*{align-self:stretch;max-width:none}#wx10-ov table{table-layout:auto;width:100%}'+
  '#wx10-ov .card h3{margin:0 0 12px;font:800 11.5px '+BD+';letter-spacing:.07em;text-transform:uppercase;color:#0f2233;display:flex;align-items:center;gap:9px}'+
  '#wx10-ov .card h3::before{content:"";width:4px;height:14px;border-radius:2px;background:linear-gradient(#0653A1,#00A0C1)}'+
  '#wx10-ov table{width:100%;border-collapse:collapse;font-size:13px}#wx10-ov th{font:700 10.5px '+MN+';letter-spacing:.06em;text-transform:uppercase;color:#6b7c8a;text-align:left;padding:6px 8px;border-bottom:1px solid #e4ecf2}'+
  '#wx10-ov td{padding:10px 8px;border-bottom:1px solid #eef3f7;vertical-align:middle}#wx10-ov tr:last-child td{border-bottom:0}'+
  '#wx10-ov .rng{position:relative;height:8px;border-radius:4px;background:#e4ecf2;min-width:140px}#wx10-ov .rng i{position:absolute;top:0;height:8px;border-radius:4px;background:linear-gradient(90deg,#7fb2e5,#0653A1)}#wx10-ov .rng u{position:absolute;top:-3px;width:3px;height:14px;border-radius:2px;background:#f5871f}'+
  '#wx10-ov .bar{height:8px;border-radius:4px;background:#e4ecf2;overflow:hidden;min-width:120px}#wx10-ov .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#00A0C1,#0653A1)}'+
  '#wx10-ov .note{font:500 12px/1.5 '+BD+';color:#5a6b78}'+
  '#wx10-ov .tm{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:14px;align-items:start;padding:14px 0;border-bottom:1px solid #eef3f7}#wx10-ov .tm:last-child{border-bottom:0}'+
  '#wx10-ov .ring{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font:800 15px '+HD+';color:#0f2233;background:conic-gradient(var(--c) calc(var(--p)*1%),#e4ecf2 0)}#wx10-ov .ring span{width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center}'+
  '#wx10-ov .tm h4{margin:0;font:700 14px '+BD+'}#wx10-ov .tm .sub{font:500 12px '+BD+';color:#6b7c8a;margin-top:2px}#wx10-ov .tm p{margin:8px 0 0;font:500 12.5px/1.5 '+BD+';color:#33414d}#wx10-ov .tm p b{color:#0f2233}'+
  '#wx10-ov .go{border:1.5px solid #dbe5ee;background:#fff;color:#0653A1;border-radius:10px;padding:6px 12px;font:700 12px '+BD+';cursor:pointer;white-space:nowrap}#wx10-ov .go:hover{background:#0653A1;color:#fff}'+
  '#wx10-ov select{border:1.5px solid #dbe5ee;border-radius:10px;padding:8px 12px;font:600 13px '+BD+';background:#fff;color:#0f2233}'+
  '#wx10-ov .empty{padding:30px;text-align:center;color:#6b7c8a}';
  var st=document.createElement('style');st.id='wx10-css';st.textContent=css;document.head.appendChild(st);

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function mxn(n){return n==null?'-':'$'+Math.round(n).toLocaleString('en-US')}
  function close(){var o=document.getElementById('wx10-ov');if(o)o.remove();document.removeEventListener('keydown',onKey)}
  function onKey(e){if(e.key==='Escape')close()}
  function shell(title,sub){
    close();var o=document.createElement('div');o.id='wx10-ov';
    o.innerHTML='<div class="bx"><div class="hd"><div style="flex:1"><h2>'+esc(title)+'</h2><small>'+esc(sub)+'</small></div><button class="x" type="button" aria-label="Close">&#10005;</button></div><div class="bd"><div class="empty">Loading...</div></div></div>';
    o.addEventListener('click',function(e){if(e.target===o)close()});o.querySelector('.x').onclick=close;
    document.addEventListener('keydown',onKey);document.body.appendChild(o);return o.querySelector('.bd');
  }

  function market(){
    var bd=shell('Market assistant','Salary expectations, what top candidates ask for, and estimated time to close each opening');
    sb.rpc('market_insights').then(function(r){
      if(r.error||!r.data){bd.innerHTML='<div class="empty">Could not load market data.</div>';return}
      var d=r.data,f=d.fill_overall||{},sal=d.salary||[],op=d.open||[];
      var max=0;sal.forEach(function(x){if(x.p75>max)max=x.p75;if(x.top_median>max)max=x.top_median});max=max||1;
      var h='<div class="kpis">'+
        '<div class="kpi"><b>'+(f.median!=null?Math.round(f.median)+' d':'-')+'</b><span>Typical time to fill (median, positions of the last 12 months)</span></div>'+
        '<div class="kpi"><b>'+(f.p25!=null?Math.round(f.p25)+'-'+Math.round(f.p75)+' d':'-')+'</b><span>Middle half of closed positions</span></div>'+
        '<div class="kpi"><b>'+(f.n||0)+'</b><span>Positions with a hire used for this estimate</span></div>'+
        '<div class="kpi"><b>'+op.length+'</b><span>Open positions tracked now</span></div></div>';
      h+='<div class="card"><h3>Open positions: estimated time to close</h3><table><thead><tr><th>Position</th><th>Open for</th><th>Applicants</th><th>Typical</th><th style="width:26%">Progress vs typical</th><th>Est. remaining</th></tr></thead><tbody>';
      op.forEach(function(o){var typ=o.typical_days||0,pc=typ?Math.min(100,Math.round(o.days_open/typ*100)):0,rem=Math.max(typ-o.days_open,0);
        h+='<tr><td><b>'+esc(o.title)+'</b></td><td>'+o.days_open+' d</td><td>'+o.applicants+'</td><td>'+typ+' d <span class="note">('+esc(o.basis)+')</span></td><td><div class="bar"><i style="width:'+pc+'%"></i></div></td><td>'+(rem?'~'+rem+' d':'Past typical')+'</td></tr>'});
      if(!op.length)h+='<tr><td colspan="6" class="empty">No open positions.</td></tr>';
      h+='</tbody></table></div>';
      h+='<div class="card"><h3>Salary expectations by role (monthly, MXN)</h3><table><thead><tr><th>Role</th><th>Applicants</th><th style="width:34%">Middle half (P25-P75) and median</th><th>Median</th><th>Top candidates ask</th></tr></thead><tbody>';
      sal.forEach(function(s){var l=Math.round(s.p25/max*100),w=Math.max(2,Math.round((s.p75-s.p25)/max*100)),m=Math.round(s.median/max*100);
        h+='<tr><td><b>'+esc(s.role)+'</b></td><td>'+s.n.toLocaleString('en-US')+'</td><td><div class="rng"><i style="left:'+l+'%;width:'+w+'%"></i><u style="left:'+m+'%"></u></div><div class="note" style="margin-top:4px">'+mxn(s.p25)+' - '+mxn(s.p75)+'</div></td><td><b>'+mxn(s.median)+'</b></td><td>'+(s.top_n>=5?'<b>'+mxn(s.top_median)+'</b> <span class="note">(n '+s.top_n+')</span>':'<span class="note">not enough data</span>')+'</td></tr>'});
      h+='</tbody></table></div>';
      h+='<p class="note">How to read this: figures come from your own pipeline, not an external market feed. Salaries are the expectations candidates typed in their applications (valid monthly values between $3,000 and $250,000, roles with at least 15 data points; confidential positions are excluded). "Top candidates" are those who got past the video stage. Time to fill is the median from position creation to the first hire, for positions created in the last 12 months, so treat it as an indication, not a promise.</p>';
      bd.innerHTML=h;
    }).catch(function(){bd.innerHTML='<div class="empty">Could not load market data.</div>'});
  }

  function col(p){return p>=75?'#22b573':p>=50?'#f5a524':'#ee6b3b'}
  function split(s){var o={sum:'',st:'',gp:''};if(!s)return o;var parts=String(s).split(' | ');o.sum=parts[0]||'';parts.slice(1).forEach(function(x){if(/^Fortalezas:|^Strengths:/i.test(x))o.st=x.replace(/^[^:]*:\s*/,'');else if(/^Brechas:|^Gaps:/i.test(x))o.gp=x.replace(/^[^:]*:\s*/,'')});return o}
  function techMatch(){
    var bd=shell('Technical match','Resume vs. position requirements, scored by the AI. Video evidence is reviewed by the Interview Analyst agent');
    sb.from('application_match').select('match_pct,summary,computed_at,applications(id,stage,position_id,candidate_id,candidates(full_name,first_name,last_name),positions(title,status))').not('match_pct','is',null).order('match_pct',{ascending:false}).limit(400).then(function(r){
      if(r.error||!r.data){bd.innerHTML='<div class="empty">Could not load matches.</div>';return}
      var rows=r.data.filter(function(x){return x.applications&&x.applications.positions&&x.applications.candidates});
      var latest=rows.reduce(function(m,x){return x.computed_at>m?x.computed_at:m},'');var latestTxt=latest?new Date(latest).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'-';
      var titles={};rows.forEach(function(x){titles[x.applications.positions.title]=1});
      var opts='<option value="">All positions</option>'+Object.keys(titles).sort().map(function(t){return '<option>'+esc(t)+'</option>'}).join('');
      bd.innerHTML='<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><select id="wx10-pos">'+opts+'</select><label class="note"><input type="checkbox" id="wx10-open" checked> Open positions only</label><span class="note" id="wx10-n"></span></div><div class="card" id="wx10-list"></div>';
      if(!rows.some(function(x){return x.applications.positions.status==='open'}))bd.querySelector('#wx10-open').checked=false;
      function paint(){
        var pv=bd.querySelector('#wx10-pos').value,oo=bd.querySelector('#wx10-open').checked;
        var list=rows.filter(function(x){return (!pv||x.applications.positions.title===pv)&&(!oo||x.applications.positions.status==='open')}).slice(0,60);
        bd.querySelector('#wx10-n').textContent=list.length+' shown, best match first. Latest score computed '+latestTxt;
        bd.querySelector('#wx10-list').innerHTML=list.length?list.map(function(x){
          var a=x.applications,c=a.candidates,name=c.full_name||((c.first_name||'')+' '+(c.last_name||'')).trim()||'Candidate',p=Math.round(x.match_pct),s=split(x.summary);
          return '<div class="tm"><div class="ring" style="--p:'+p+';--c:'+col(p)+'"><span>'+p+'%</span></div><div><h4>'+esc(name)+'</h4><div class="sub">'+esc(a.positions.title)+' &middot; '+esc(String(a.stage||'').replace(/_/g,' '))+'</div>'+(s.sum?'<p>'+esc(s.sum)+'</p>':'')+(s.st?'<p><b>Strengths:</b> '+esc(s.st)+'</p>':'')+(s.gp?'<p><b>Gaps:</b> '+esc(s.gp)+'</p>':'')+'</div><button class="go" type="button" data-pid="'+esc(a.position_id)+'">Open position</button></div>'}).join(''):'<div class="empty">No matches for this filter.</div>';
        Array.prototype.forEach.call(bd.querySelectorAll('.go'),function(b){b.onclick=function(){var id=b.getAttribute('data-pid');close();try{openJob(id)}catch(e){}}});
      }
      bd.querySelector('#wx10-pos').onchange=paint;bd.querySelector('#wx10-open').onchange=paint;paint();
    }).catch(function(){bd.innerHTML='<div class="empty">Could not load matches.</div>'});
  }

  function live(){
    Array.prototype.forEach.call(document.querySelectorAll('.wx7-rc:not([data-wx10])'),function(c){
      var b=c.querySelector('b');if(!b)return;var t=b.textContent||'';var fn=null,desc='';
      if(/^Technical match/i.test(t)){fn=techMatch;b.textContent='Technical match (resume vs. role)';desc='AI match % of each resume against the position, with strengths and gaps. Video evidence is reviewed by the Interview Analyst agent.'}
      else if(/^Market assistant/i.test(t)){fn=market;desc='Salary expectations by role, what top candidates ask for, and estimated time to close each opening, from your own pipeline.'}
      if(!fn)return;c.setAttribute('data-wx10','1');
      var tag=c.querySelector('.wx7-tag');if(tag){tag.textContent='Live';tag.classList.add('wx10-live')}
      var d=c.querySelector('.d');if(d)d.textContent=desc;
      c.style.display='flex';c.style.flexDirection='column';
      var btn=document.createElement('button');btn.type='button';btn.className='wx10-open';btn.textContent='Open';btn.onclick=fn;c.appendChild(btn);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.an-intel h3.wx7-h:not([data-wx10])'),function(h){
      if(!/coming soon/i.test(h.textContent||''))return;
      var cards=h.parentElement.querySelectorAll('.wx7-rc');var all=cards.length&&Array.prototype.every.call(cards,function(c){return c.hasAttribute('data-wx10')});
      if(!all)return;h.setAttribute('data-wx10','1');
      Array.prototype.forEach.call(h.childNodes,function(n){if(n.nodeType===3&&/coming soon/i.test(n.textContent))n.textContent='Match and market insights'});
    });
  }
  var t=null;function tick(){if(t)return;t=setTimeout(function(){t=null;try{live()}catch(e){}},300)}
  new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});tick();
})();
