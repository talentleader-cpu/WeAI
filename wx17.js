/* wx17: inicio de sesion - selector Dia/Noche + correccion de contraste en modo Night */
(function(){
  if(window.__wx17) return; window.__wx17=1;
  var css=
  '#login .wx17-sw{position:fixed;top:18px;right:18px;z-index:6;display:inline-flex;gap:2px;padding:3px;border-radius:12px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.34);backdrop-filter:blur(6px)}'+
  '#login .wx17-sw button{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;color:#fff;border-radius:9px;padding:7px 12px;font:600 12.5px "Instrument Sans",system-ui,sans-serif;cursor:pointer;width:auto;margin:0;height:auto;box-shadow:none}'+
  '#login .wx17-sw button svg{width:14px;height:14px;display:block}'+
  '#login .wx17-sw button[aria-pressed="true"]{background:#fff;color:#0653A1}'+
  '#login .wx17-sw button:focus-visible{outline:2px solid #96D4E7;outline-offset:1px}'+
  'html.wx4-night #login .wx17-sw{background:rgba(14,26,44,.78);border:1px solid rgba(120,160,225,.30)}'+
  'html.wx4-night #login .wx17-sw button{color:#b9cae6}'+
  'html.wx4-night #login .wx17-sw button[aria-pressed="true"]{background:#2f6fe0;color:#fff}'+
  'html.wx4-night #login .card #loginBtn{background:linear-gradient(180deg,#3b78e8 0%,#2559c9 100%)!important;color:#fff!important;border:1px solid rgba(160,190,255,.35)!important;box-shadow:0 6px 18px rgba(20,60,160,.35)!important}'+
  'html.wx4-night #login .card #loginBtn:hover{filter:brightness(1.08)}'+
  'html.wx4-night #login .card input{border:1px solid rgba(120,160,225,.28)!important;color:#e8f0ff!important}'+
  'html.wx4-night #login .card input:focus{border-color:#5b93f0!important;box-shadow:0 0 0 3px rgba(91,147,240,.22)!important;outline:none}'+
  'html.wx4-night #login .card input::placeholder{color:#6f84a6!important}'+
  'html.wx4-night #login .card span:empty{background:rgba(120,160,225,.22)!important}'+
  'html.wx4-night #login .card label{color:#c7d6ee!important}'+
  'html.wx4-night #login .card .slogan{color:#7db7f2!important}'+
  'html.wx4-night #login .card a,html.wx4-night #login .card [id*="forgot"]{color:#8aa4cc!important}'+
  /* Solo Google: se oculta correo/contrasena/Sign in/Forgot password */
  '#login .card>label,#login .card>#email,#login .card>#password,#login .card>#loginBtn,#login .card>#loginErr,#login .card>#forgotLink{display:none!important}'+
  '#login .card div:has(>#googleLoginBtn)>div:first-child{display:none!important}'+
  '#login .card #googleLoginBtn{padding-top:13px!important;padding-bottom:13px!important;font-size:15px!important}'+
  '#login .card .wx17-note{margin:14px 0 18px;text-align:center;font:500 13.5px "Instrument Sans",system-ui,sans-serif;color:#5a6b78}'+
  'html.wx4-night #login .card .wx17-note{color:#9fb3d1}';
  var st=document.createElement('style'); st.id='wx17-css'; st.textContent=css; document.head.appendChild(st);
  var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function isNight(){ return document.documentElement.classList.contains('wx4-night'); }
  function sync(){ var sw=document.getElementById('wx17-sw'); if(!sw) return; var n=isNight(); sw.querySelector('.d').setAttribute('aria-pressed',n?'false':'true'); sw.querySelector('.n').setAttribute('aria-pressed',n?'true':'false'); }
  function set(on){
    document.documentElement.classList.toggle('wx4-night',!!on);
    try{ localStorage.setItem('wx4-night',on?'1':'0'); }catch(e){}
    sync();
  }
  function build(){
    var l=document.getElementById('login'); if(!l||document.getElementById('wx17-sw')) return;
    var sw=document.createElement('div'); sw.id='wx17-sw'; sw.className='wx17-sw'; sw.setAttribute('role','group'); sw.setAttribute('aria-label','Theme');
    sw.innerHTML='<button type="button" class="d">'+SUN+'Day</button><button type="button" class="n">'+MOON+'Night</button>';
    sw.querySelector('.d').onclick=function(){ set(false); };
    sw.querySelector('.n').onclick=function(){ set(true); };
    l.insertBefore(sw,l.firstChild); sync();
    var sl=l.querySelector('.card .slogan');
    if(sl&&!l.querySelector('.wx17-note')){ var n=document.createElement('p'); n.className='wx17-note'; n.textContent='Sign in with your Wexpand Google account.'; sl.parentNode.insertBefore(n,sl.nextSibling); }
  }
  build();
  new MutationObserver(function(){ build(); sync(); }).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();
