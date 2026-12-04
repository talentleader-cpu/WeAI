// WeAI portfolio.js (2026-11-27): portfolio for positions with positions.portfolio_required (e.g. Video Editor - 253).
// Shows the portfolio the candidate submitted inside "Documents & video" and adds a "Portfolio" toggle to the client view settings.
(function(){
  if(window.__wxPortfolio) return; window.__wxPortfolio = true;
  var reqCache = {};
  async function posRequired(pid){
    if(!pid) return false;
    if(pid in reqCache) return reqCache[pid];
    try{
      var r = await sb.from('positions').select('portfolio_required').eq('id', pid).maybeSingle();
      reqCache[pid] = !!(r && r.data && r.data.portfolio_required);
    }catch(e){ reqCache[pid] = false; }
    return reqCache[pid];
  }
  function safeUrl(u){
    u = String(u || '').trim();
    if(!u) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
    return 'https://' + u;
  }
  function escH(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  async function addRow(a){
    if(!a || !a.id) return;
    window.__wxPfLast = a.id;
    if(!(await posRequired(a.position_id))) return;
    var r = await sb.from('applications').select('portfolio_url,portfolio_file_url,portfolio_file_name,portfolio_submitted_at').eq('id', a.id).maybeSingle();
    if(window.__wxPfLast !== a.id) return;
    var box = document.getElementById('pwpDocs'); if(!box) return;
    var old = box.querySelector('.wx-portfolio-row'); if(old) old.remove();
    var d = (r && r.data) || {};
    var link = safeUrl(d.portfolio_url);
    var file = (d.portfolio_file_url && /^https?:\/\//i.test(d.portfolio_file_url)) ? d.portfolio_file_url : '';
    var has = !!(link || file);
    var html = '<span class="dn">Portfolio (required)</span><span class="ds ' + (has ? 'ok' : '') + '">' + (has ? 'Submitted ✓' : 'Not submitted yet') + '</span>';
    if(link) html += '<a class="btn-ghost" href="' + escH(link) + '" target="_blank" rel="noopener">Open link</a>';
    if(file) html += '<a class="btn-ghost" href="' + escH(file) + '" target="_blank" rel="noopener">' + escH(d.portfolio_file_name || 'Open file') + '</a>';
    var div = document.createElement('div');
    div.className = 'pwdoc wx-portfolio-row';
    div.innerHTML = html;

    var bar=document.createElement('span'); bar.style.cssText='display:inline-flex;gap:8px;flex-wrap:wrap;margin-left:8px';
    function say(m){ try{ if(typeof T==='function') T(m); else console.log(m); }catch(e){} }
    async function savePf(patch){ patch.portfolio_submitted_at=new Date().toISOString(); var u=await sb.from('applications').update(patch).eq('id',a.id); if(u.error) throw u.error; }
    var bl=document.createElement('button'); bl.type='button'; bl.className='btn-ghost'; bl.textContent=link?'Change link':'Add link';
    bl.onclick=async function(){ var v=window.prompt('Portfolio link (https://...)',link||''); if(v===null) return; v=safeUrl(v); if(!v){ say('Enter a valid link'); return; } try{ await savePf({portfolio_url:v}); say('Portfolio link saved'); addRow(a); }catch(e){ say('Error: '+(e.message||e)); } };
    var bf=document.createElement('button'); bf.type='button'; bf.className='btn-ghost'; bf.textContent=file?'Replace file':'Upload file';
    bf.onclick=function(){ var inp=document.createElement('input'); inp.type='file'; inp.onchange=async function(){ var f=inp.files&&inp.files[0]; if(!f) return; if(f.size>50*1024*1024){ say('Max 50 MB'); return; } try{ bf.textContent='Uploading...'; var nm=f.name.replace(/[^A-Za-z0-9._-]+/g,'_'); var path=a.id+'/portfolio-'+Date.now()+'-'+nm; var up=await sb.storage.from('assessment-docs').upload(path,f,{contentType:f.type||'application/octet-stream'}); if(up.error) throw up.error; var pu=sb.storage.from('assessment-docs').getPublicUrl(path).data.publicUrl; await savePf({portfolio_file_url:pu,portfolio_file_name:f.name}); say('Portfolio uploaded'); addRow(a); }catch(e){ bf.textContent='Upload file'; say('Error: '+(e.message||e)); } }; inp.click(); };
    bar.appendChild(bl); bar.appendChild(bf); div.appendChild(bar);
    box.appendChild(div);
  }

  var oRender = window.pwDocsRender;
  if(typeof oRender === 'function'){
    window.pwDocsRender = function(a){
      var out = oRender.apply(this, arguments);
      try{ addRow(a); }catch(e){}
      return out;
    };
  }

  async function injectToggle(){
    if(typeof pwPos === 'undefined' || !pwPos) return;
    if(!(await posRequired(pwPos.id))) return;
    var ref = document.getElementById('cvf_matrix_pdf');
    if(!ref || document.getElementById('cvf_portfolio')) return;
    var lab = ref.closest('label'); if(!lab || !lab.parentNode) return;
    var f = pwPos.client_view_fields || {};
    var n = document.createElement('label');
    n.style.cssText = lab.style.cssText;
    n.innerHTML = '<input type="checkbox" id="cvf_portfolio" ' + (f.portfolio !== false ? 'checked' : '') + ' style="width:16px;height:16px;flex:0 0 auto;margin-top:2px;accent-color:var(--blue)"><span><span>Portfolio</span><div class="muted" style="font-size:11px;margin-top:1px">The portfolio link or file the candidate submitted. Only for positions that require a portfolio.</div></span>';
    lab.parentNode.insertBefore(n, lab.nextSibling);
  }
  var oOpen = window.pwOpenClientView;
  if(typeof oOpen === 'function'){
    window.pwOpenClientView = async function(){
      var out = await oOpen.apply(this, arguments);
      try{ await injectToggle(); }catch(e){}
      return out;
    };
  }
  var oSave = window.pwSaveClientView;
  if(typeof oSave === 'function'){
    window.pwSaveClientView = async function(){
      var cb = document.getElementById('cvf_portfolio');
      var val = cb ? cb.checked : null;
      var out = await oSave.apply(this, arguments);
      if(cb !== null && typeof pwPos !== 'undefined' && pwPos){
        try{
          var nf = Object.assign({}, pwPos.client_view_fields || {}, { portfolio: val });
          var u = await sb.from('positions').update({ client_view_fields: nf }).eq('id', pwPos.id);
          if(!u.error) pwPos.client_view_fields = nf;
        }catch(e){}
      }
      return out;
    };
  }
})();
