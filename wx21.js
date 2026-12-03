/* wx21: Job description en el encabezado de la posicion + vista previa dentro de la pagina (sin pestana nueva) */
(function(){
  if(window.__wx21) return; window.__wx21=1;
  var css=
  '.pw-topmain .jdmini{margin:12px 0 0!important;padding:0!important;border:0!important;background:transparent!important;display:flex;align-items:center;gap:6px;width:max-content;max-width:100%}'+
  '.pw-topmain .jdmini .jdmini-doc{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px 0 8px;border:1px solid #d5dde8;border-radius:12px;background:#fff;cursor:pointer;text-align:left}'+
  '.pw-topmain .jdmini .jdmini-doc:hover{border-color:#275AAA;background:#f3f8ff}'+
  '.pw-topmain .jdmini .jdmini-ic{width:30px!important;height:30px!important}'+
  '.pw-topmain .jdmini .jdmini-tx b{font-size:13.5px}'+
  '.pw-topmain .jdmini .jdmini-tx small{font-size:12px}'+
  '#wx21-prev{margin:0 0 18px;border:1px solid #d5dde8;border-radius:16px;background:#fff;overflow:hidden;box-shadow:0 8px 24px rgba(18,38,58,.08)}'+
  '#wx21-prev .h{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid #e6ecf3;background:#f7f9fc}'+
  '#wx21-prev .h b{font:700 15px "Bricolage Grotesque","Instrument Sans",sans-serif;color:#12263a;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#wx21-prev .h button,#wx21-prev .h a{height:34px;padding:0 14px;border-radius:9px;border:1px solid #cfd8e4;background:#fff;color:#1b3f78;font:600 13px "Instrument Sans",sans-serif;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer}'+
  '#wx21-prev iframe{display:block;width:100%;height:72vh;min-height:480px;border:0;background:#fff}'+
  'html.wx4-night #wx21-prev iframe{filter:hue-rotate(180deg) invert(1) contrast(1.1905)}';
  var st=document.createElement('style'); st.id='wx21-css'; st.textContent=css; document.head.appendChild(st);

  function pos(){ try{ return (typeof pwPos!=='undefined')?pwPos:null; }catch(e){ return null; } }
  function closePrev(){ var p=document.getElementById('wx21-prev'); if(p) p.remove(); }
  function openPrev(){
    var p=pos(); if(!p||!p.job_description_pdf_url) return;
    var ex=document.getElementById('wx21-prev'); if(ex){ ex.remove(); return; }
    var card=document.querySelector('.pw-card'); if(!card) return;
    var d=document.createElement('div'); d.id='wx21-prev'; d.setAttribute('data-pos',p.id||'');
    d.innerHTML='<div class="h"><b></b><a target="_blank" rel="noopener">Open in new tab</a><button type="button" class="x">Close</button></div><iframe title="Job description"></iframe>';
    d.querySelector('b').textContent='Job description · '+(p.title||'');
    d.querySelector('a').href=p.job_description_pdf_url;
    d.querySelector('iframe').src=p.job_description_pdf_url;
    d.querySelector('.x').onclick=closePrev;
    card.parentElement.insertBefore(d,card.nextSibling);
    try{ d.scrollIntoView({behavior:'smooth',block:'nearest'}); }catch(e){}
  }
  var lastCall=0;
  window.pwJdOpen=function(){ var n=Date.now(); if(n-lastCall<350) return; lastCall=n; return openPrev(); };

  function scan(){
    var j=document.querySelector('.jdmini'), tm=document.querySelector('.pw-topmain');
    if(j&&tm&&j.parentElement!==tm){ tm.appendChild(j); }
    var pv=document.getElementById('wx21-prev'); var p=pos();
    if(pv&&(!p||pv.getAttribute('data-pos')!==(p.id||'')||!document.querySelector('.pw-card'))) pv.remove();
  }
  setInterval(function(){ try{scan();}catch(e){} },500);
})();
