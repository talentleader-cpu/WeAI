/* wx12.js - 2026-12-02 - CV: nunca mandar a RecruitCRM; usar el CV original guardado en WeAI */
(function(){
  if(window.__wx12cv) return; window.__wx12cv=1;
  var RC=/^https?:\/\/[^\/]*recruitcrm\./i;
  function fix(o,d){
    if(!o||typeof o!=='object'||d>6) return;
    if(Array.isArray(o)){ for(var i=0;i<o.length;i++) fix(o[i],d+1); return; }
    if(typeof o.resume_url==='string' && RC.test(o.resume_url) && ('raw_cv_pdf_url' in o)){
      var raw=o.raw_cv_pdf_url;
      o.resume_url_crm=o.resume_url;
      o.resume_url=(raw && !RC.test(raw))?raw:null;
    }
    for(var k in o){ var v=o[k]; if(v&&typeof v==='object') fix(v,d+1); }
  }
  function install(n){
    try{
      if(typeof sb==='undefined'){ if(n<40) return setTimeout(function(){install(n+1)},250); return; }
      var p=sb.from('candidates').select('id');
      while(p && !Object.prototype.hasOwnProperty.call(p,'then')) p=Object.getPrototypeOf(p);
      if(!p || p===Object.prototype || p.__wx12) return;
      var orig=p.then; p.__wx12=1;
      p.then=function(f,r){
        return orig.call(this,function(res){ try{ if(res&&res.data) fix(res.data,0); }catch(e){} return f?f(res):res; },r);
      };
    }catch(e){}
  }
  install(0);
})();

/* ---- wx12 UI: noche coherente, espacios, tabla, iconos de Hot Lists ---- */
(function(){
  if(window.__wx12uiOn) return; window.__wx12uiOn=1;
  var G='hue-rotate(180deg) invert(1) contrast(1.1905)';
  var css=[
  'html.wx4-night .side{background:linear-gradient(180deg,#0f2a4e 0%,#0c2140 38%,#091628 72%,#070f1b 100%)!important;border-right:1px solid rgba(120,160,225,.14)}',
  'html.wx4-night #login{filter:'+G+';background:radial-gradient(1100px 640px at 15% -8%,#15407f 0%,rgba(21,64,127,0) 62%),radial-gradient(1000px 620px at 100% 40%,#0f3366 0%,rgba(15,51,102,0) 60%),radial-gradient(900px 520px at 70% 115%,#0d2d58 0%,rgba(13,45,88,0) 60%),#07101d!important}',
  'html.wx4-night #login .card{background:#0e1a2c!important;border:1px solid rgba(120,160,225,.2)!important;box-shadow:0 30px 80px rgba(0,0,0,.5)!important;color:#d9e6fb!important}',
  'html.wx4-night #login .card *:not(button):not(input):not(svg):not(path){color:#cfe0fa}',
  'html.wx4-night #login .card .slogan{color:#6fb4dc!important}',
  'html.wx4-night #login img{filter:brightness(2.2) saturate(1.1)!important}',
  'html.wx4-night #login input{background:#091526!important;border:1px solid rgba(120,160,225,.25)!important;color:#e8f0ff!important}',
  'html.wx4-night #login input::placeholder{color:#6f87ad}',
  'html.wx4-night #login input:-webkit-autofill,html.wx4-night #login input:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 100px #091526 inset!important;-webkit-text-fill-color:#e8f0ff!important;caret-color:#e8f0ff}',
  'html.wx4-night #login .card button{background:transparent!important;color:#d9e6fb!important;border:1px solid rgba(120,160,225,.28)!important;font-weight:600}',
  'html.wx4-night #login .card button:first-of-type:not(:has(svg)):not(:has(img)){background:linear-gradient(180deg,#5b93e8,#3f78d6)!important;color:#06142a!important;border:0!important;font-weight:700}',
  '.ts-wrap>.pw-back{margin:0 0 16px}',
  '.ts-wrap .toolbar{gap:12px!important;row-gap:12px!important;flex-wrap:wrap;padding:0 0 18px!important}',
  'table td.name{font-weight:600;min-width:150px}',
  'table:has(a.cv){width:100%}',
  'table:has(a.cv) th,table:has(a.cv) td{padding-left:10px!important;padding-right:10px!important}',
  'table:has(a.cv) td:nth-child(3),table:has(a.cv) td:nth-child(6){white-space:nowrap}',
  'table:has(a.cv) td:nth-child(4){max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  'table:has(a.cv) td:nth-child(5) .chips{max-width:240px}',
  'table:has(a.cv) tbody tr td{vertical-align:middle}',
  'a.cv{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:999px;border:1px solid rgba(37,99,235,.3);background:rgba(37,99,235,.08);color:#1d4ed8!important;font-weight:600;font-size:12.5px;text-decoration:none!important;white-space:nowrap;transition:background .15s,transform .15s}',
  'a.cv::after{content:"\\2197";font-size:11px}',
  'a.cv:hover{background:rgba(37,99,235,.16);transform:translateY(-1px)}',
  '.ccard .avatar.wx12-ic{background:linear-gradient(145deg,#eaf2ff,#d5e5fb)!important;color:#1b4fa0;border:1px solid rgba(27,79,160,.14);display:flex;align-items:center;justify-content:center;box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 4px 10px rgba(27,79,160,.12)}',
  '.ccard .avatar.wx12-ic svg{width:28px;height:28px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'
  ].join('\n');
  var st=document.createElement('style'); st.id='wx12-css'; st.textContent=css; document.head.appendChild(st);
  var P={
   users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
   spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
   code:'<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
   bank:'<path d="M3 21h18"/><path d="M5 21V10"/><path d="M9 21V10"/><path d="M15 21V10"/><path d="M19 21V10"/><path d="M12 3L3 8h18z"/>',
   factory:'<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/>',
   heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/><path d="M3.2 12h6.3l1.5-3 2 6 1.5-3h5.3"/>',
   truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 8.4A1 1 0 0 0 17.5 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
   hat:'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
   headset:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
   scale:'<path d="M12 3v18"/><path d="M5 7l-3 8a4 4 0 0 0 6 0z"/><path d="M19 7l-3 8a4 4 0 0 0 6 0z"/><path d="M5 7h14"/><path d="M8 21h8"/>',
   pen:'<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
   trend:'<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
   mega:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
   cap:'<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
   bag:'<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
   bolt:'<path d="M13 2L3 14h8l-1 8 10-12h-8z"/>',
   shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
   home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
   db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
   fork:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
   plane:'<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
   flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'
  };
  var MAP=[
   [/talent pool|pool/i,'users'],[/\bai\b|artificial|machine|data science/i,'spark'],[/it\b|software|tech|develop|engineer/i,'code'],
   [/financ|account|bank|audit/i,'bank'],[/manufact|industr|product/i,'factory'],[/health|medic|pharma|hospital/i,'heart'],
   [/logist|supply|transport|shipping/i,'truck'],[/construct|architect|civil/i,'hat'],[/human res|\bhr\b|recruit|people/i,'users'],
   [/support|customer|service|call/i,'headset'],[/legal|law|compliance/i,'scale'],[/design|creative|ux|art/i,'pen'],
   [/sales|business dev|commerc/i,'trend'],[/market|advert|media|comm/i,'mega'],[/educat|school|univers|train/i,'cap'],
   [/retail|ecommerce|e-commerce|store/i,'bag'],[/energy|oil|gas|power|util/i,'bolt'],[/secur/i,'shield'],
   [/real estate|property/i,'home'],[/data|analyt/i,'db'],[/hotel|restaurant|food|tourism/i,'fork'],[/travel|aviation|airline/i,'plane']
  ];
  function pick(name){ for(var i=0;i<MAP.length;i++){ if(MAP[i][0].test(name)) return P[MAP[i][1]]; } return P.flame; }
  function icons(){
    try{
      var els=document.querySelectorAll('.ccard .avatar:not(.wx12-ic)');
      for(var i=0;i<els.length;i++){
        var a=els[i]; if(a.textContent.trim()!=='HL') continue;
        var n=a.parentElement.querySelector('.cname'); var name=n?n.textContent:'';
        a.classList.add('wx12-ic'); a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+pick(name)+'</svg>';
      }
      var td=document.querySelectorAll('table:has(a.cv) tbody tr td:nth-child(4):not([title])');
      for(var j=0;j<td.length;j++){ td[j].title=td[j].textContent.trim(); }
    }catch(e){}
  }
  var busy=false;
  new MutationObserver(function(){ if(busy) return; busy=true; setTimeout(function(){busy=false;icons();},120); }).observe(document.body,{childList:true,subtree:true});
  icons();
})();
