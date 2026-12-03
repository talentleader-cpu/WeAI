/* wx22: Fase 4 - rediseno de Overview, Intake, Intelligence y Assessment (solo capa visual) */
(function(){
  if(window.__wx22) return; window.__wx22=1;
  var F='"Instrument Sans",system-ui,sans-serif', H='"Bricolage Grotesque","Instrument Sans",sans-serif';
  var css=
  '#pwBody{--wx22-b:#d9e2ee;--wx22-s:#f6f9fd;--wx22-ink:#12263a;--wx22-mut:#5b6b7e;--wx22-blue:#275AAA}'+
  '#pwBody .ik-wrap,#pwBody .pi-wrap,#pwBody .ab-wrap{max-width:none!important;width:100%!important;margin:0!important}'+
  '#pwBody input:not([type=checkbox]):not([type=radio]):not([type=range]),#pwBody textarea,#pwBody select{font-family:'+F+'!important;font-size:14px!important;line-height:1.45;color:var(--wx22-ink);border:1px solid var(--wx22-b)!important;border-radius:10px!important;background:#fff;padding:10px 12px;transition:border-color .15s,box-shadow .15s}'+
  '#pwBody input:focus,#pwBody textarea:focus,#pwBody select:focus{outline:0;border-color:var(--wx22-blue)!important;box-shadow:0 0 0 3px rgba(39,90,170,.14)}'+
  '#pwBody textarea{min-height:78px;resize:vertical}'+
  '#pwBody label,#pwBody .ik-f>label,#pwBody .ik-f>b{font:600 12.5px '+F+';letter-spacing:.01em;color:var(--wx22-mut)}'+
  '#pwBody .ik-top{display:flex;align-items:center;gap:16px;padding:6px 0 14px}'+
  '#pwBody .ik-top h2,#pwBody .ik-top h3{font:700 22px '+H+';color:var(--wx22-ink);margin:0}'+
  '#pwBody .ik-sec{border:1px solid var(--wx22-b)!important;border-radius:16px!important;box-shadow:0 2px 10px rgba(18,38,58,.04)!important;margin:0 0 16px!important;padding:22px 24px!important}'+
  '#pwBody .ik-sh{margin-bottom:16px!important}'+
  '#pwBody .ik-sh h3,#pwBody .ik-sh b{font:700 17px '+H+'!important;color:var(--wx22-ink)}'+
  '#pwBody .ik-sh small,#pwBody .ik-sh p{font:400 13px '+F+';color:var(--wx22-mut)}'+
  '#pwBody .ik-grid{gap:14px 18px!important}'+
  '#pwBody .ik-pctbar{height:8px!important;border-radius:99px!important}'+
  '#pwBody .pi-hero{border-radius:20px!important;padding:32px 36px!important;max-width:none!important;background:linear-gradient(135deg,#0d2f4f,#123f6b 60%,#1a5a8f)!important}'+
  '#pwBody .pi-hero h1,#pwBody .pi-hero h2,#pwBody .pi-hero h3{font:700 30px/1.1 '+H+'!important;text-transform:none!important;letter-spacing:-.01em!important;margin:0 0 10px!important}'+
  '#pwBody .pi-hero p{font:400 15px/1.55 '+F+'!important;max-width:62ch}'+
  '#wx22-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0 4px}'+
  '#wx22-steps div{background:#fff;border:1px solid var(--wx22-b);border-radius:14px;padding:14px 16px;font:400 13px/1.45 '+F+';color:var(--wx22-mut)}'+
  '#wx22-steps b{display:block;font:700 15px '+H+';color:var(--wx22-ink);margin-bottom:2px}'+
  '#wx22-steps i{font-style:normal;display:inline-flex;width:22px;height:22px;border-radius:50%;background:#e6effb;color:var(--wx22-blue);font:700 12px '+F+';align-items:center;justify-content:center;margin-right:8px}'+
  '#pwBody .ab-block,#pwBody .aig-wrap,#pwBody .ab-comp{border:1px solid var(--wx22-b)!important;border-radius:16px!important;background:#fff}'+
  '#pwBody .ab-sum{border-radius:14px!important;background:var(--wx22-s)!important;border:1px solid var(--wx22-b)!important}'+
  '#pwBody .ab-hero{border-radius:20px!important;padding:26px 30px!important}'+
  '#pwBody .ab-hero h3{font:700 26px/1.1 '+H+'!important;text-transform:none!important;letter-spacing:-.01em!important;color:#fff!important;margin:0 0 10px!important}'+
  '#pwBody .ab-hero p{font:400 14.5px/1.55 '+F+'!important;color:rgba(255,255,255,.92)!important;max-width:64ch}'+
  '#pwBody .ab-comp{padding:14px 18px!important}'+
  '#pwBody .ab-comp .cfg{border:0!important;background:transparent!important;display:flex;align-items:center;gap:10px}'+
  '#pwBody .ab-comp .cfg input{width:72px;text-align:center}'+
  '#pwBody .ab-wrap{display:flex;flex-direction:column;gap:16px}'+
  '#pwBody .ab-wrap h2,#pwBody .ab-wrap h3{font-family:'+H+'!important;color:var(--wx22-ink)}'+
  '#pwBody .ov-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important}'+
  '#pwBody .ov-cell{background:var(--wx22-s);border:1px solid var(--wx22-b);border-radius:14px;padding:14px 16px;min-width:0}'+
  '#pwBody .ov-cell *:first-child{font:600 11px '+F+';letter-spacing:.08em;text-transform:uppercase;color:var(--wx22-mut)}'+
  '#pwBody .pw-div{display:none!important}'+
  '#pwBody .pw-head>h3,#pwBody>h3{font:700 18px '+H+';color:var(--wx22-ink);margin:26px 0 10px}'+
  '#pwBody .pw-head>h3+p,#pwBody>h3+p{background:#fff;border:1px solid var(--wx22-b);border-radius:16px;padding:20px 24px;font:400 14.5px/1.7 '+F+';color:#24384d;max-width:none;white-space:pre-line}'+
  '@media(max-width:900px){#wx22-steps{grid-template-columns:1fr}#pwBody .ov-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}'+
  'html.wx4-night #wx22-steps div{background:#fff}';
  var st=document.createElement('style'); st.id='wx22-css'; st.textContent=css; document.head.appendChild(st);
  function steps(){
    var hero=document.querySelector('#pwBody .pi-hero');
    if(!hero||document.getElementById('wx22-steps')) return;
    var d=document.createElement('div'); d.id='wx22-steps';
    d.innerHTML='<div><b><i>1</i>Reads the intake</b>The AI reads what the client told you in the Intake meeting.</div><div><b><i>2</i>Proposes criteria</b>Requirements, competencies and knockouts, each with its reasoning.</div><div><b><i>3</i>You approve</b>You edit and approve; only then do they become the official criteria.</div>';
    hero.parentNode.insertBefore(d,hero.nextSibling);
  }
  setInterval(function(){ try{steps();}catch(e){} },700);
})();
