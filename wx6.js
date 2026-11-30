/* WeAI design layer 6: polish. Visible keyboard focus, hover/press states, consistent form focus, back-link pills, sidebar active indicator, table row hover, responsive top bar, reduced-motion, and hides a page heading only when it repeats the top-bar title. Removes nothing. */
(function(){
  if(window.__wx6)return;window.__wx6=1;
  var css=
  '::selection{background:#96D4E7;color:#00415E}'+
  'html{scrollbar-width:thin;scrollbar-color:#c3d2de transparent}'+
  '*::-webkit-scrollbar{width:10px;height:10px}*::-webkit-scrollbar-thumb{background:#c3d2de;border-radius:10px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:#9fb6c8;background-clip:content-box;border:2px solid transparent}'+
  ':focus-visible{outline:2px solid #00A0C1!important;outline-offset:2px!important}'+
  'input:focus-visible,select:focus-visible,textarea:focus-visible{outline:none!important}'+
  'input:focus,select:focus,textarea:focus{border-color:#0653A1!important;box-shadow:0 0 0 3px rgba(6,83,161,.16)!important}'+
  'button,.btn-primary,.btn-ghost,#nav .item,.wxh-card,.pcard,#view tbody tr{transition:background-color .15s,border-color .15s,box-shadow .18s,transform .18s,color .15s}'+
  '.btn-primary:hover{box-shadow:0 6px 16px rgba(6,83,161,.28);transform:translateY(-1px)}'+
  '.btn-primary:active{transform:none;box-shadow:none}'+
  '.btn-ghost:hover{border-color:#96D4E7}'+
  '.wxh-card:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(15,34,51,.10)}'+
  '.pcard:hover{box-shadow:0 6px 18px rgba(15,34,51,.10);transform:translateY(-1px)}'+
  '#view tbody tr:hover{background:rgba(150,212,231,.14)}'+
  '#view{font-variant-numeric:tabular-nums}'+
  '#nav .item.active{box-shadow:inset 3px 0 0 #F07E2E}'+
  '#nav .item:not(.active):hover{background:rgba(255,255,255,.08)}'+
  '.pw-back{display:inline-flex!important;align-items:center;gap:6px;background:#fff!important;border:1px solid #e4ecf2!important;color:#0653A1!important;border-radius:999px!important;padding:6px 13px!important;font:600 12.5px "Instrument Sans",system-ui,sans-serif!important;cursor:pointer}'+
  '.pw-back:hover{border-color:#0653A1!important;transform:translateX(-2px)}'+
  '.wx6-dup{display:none!important}'+
  '.topbar{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}'+
  '@media(max-width:1180px){.topbar .wx5-sw button{font-size:0;gap:0;padding:7px 9px}.topbar .wx5-search{max-width:260px}}'+
  '@media(max-width:860px){.topbar .wx5-search{display:none}.topbar{padding:12px 16px!important;gap:8px!important}.topbar .wx5-sec{display:none}}'+
  '@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}.wxh-card:hover,.pcard:hover,.btn-primary:hover{transform:none}}';
  var st=document.createElement('style');st.id='wx6-css';st.textContent=css;document.head.appendChild(st);
  function dedupe(){
    var pt=document.getElementById('pageTitle'),v=document.getElementById('view');if(!pt||!v)return;
    var tt=pt.textContent.trim().toLowerCase();
    Array.prototype.forEach.call(v.querySelectorAll('.wx6-dup'),function(e){if(e.textContent.trim().toLowerCase()!==tt)e.classList.remove('wx6-dup')});
    if(!tt)return;
    var hs=v.querySelectorAll('h1,h2,h3');
    for(var i=0;i<hs.length&&i<2;i++){var h=hs[i];if(h.children.length===0&&h.textContent.trim().toLowerCase()===tt&&!h.closest('.modal,[role=dialog]'))h.classList.add('wx6-dup')}
  }
  var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(dedupe,150)}).observe(document.body,{childList:true,subtree:true,characterData:true});
  dedupe();
})();
