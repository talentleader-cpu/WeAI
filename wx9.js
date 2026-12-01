/* WeAI design layer 9: WeAI Assistant redesign (header, sizes), CVs keep natural colors in night mode, CV preview sidebar redesign. Display-only: no data is read or written. */
(function(){
  if(window.__wx9)return;window.__wx9=1;
  var G='hue-rotate(180deg) invert(1) contrast(1.1905)';
  var HD='"Bricolage Grotesque","Instrument Sans",system-ui,sans-serif',BD='"Instrument Sans",system-ui,sans-serif',MN='"IBM Plex Mono",monospace';
  var ICO_EXP="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7'/%3E%3C/svg%3E\")";
  var ICO_MIN="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7'/%3E%3C/svg%3E\")";
  var ICO_X="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\")";
  var css=
  'html.wx4-night iframe,html.wx4-night embed,html.wx4-night object,html.wx4-night .wxce-prev,html.wx4-night .pwp-docx{filter:'+G+'}'+
  'html.wx4-night .wx4-keep iframe,html.wx4-night .wx7-keep iframe,html.wx4-night .wx4-keep embed,html.wx4-night .wx7-keep embed,html.wx4-night .wx4-keep object,html.wx4-night .wx7-keep object{filter:none}'+
  'html.wx4-night .pwp-head{filter:'+G+'}'+
  '#assistant{width:min(420px,94vw)!important;height:min(620px,calc(100vh - 140px))!important;max-height:none!important;right:24px!important;bottom:92px!important}'+
  '#assistant.big{width:min(860px,94vw)!important;height:min(86vh,800px)!important}'+
  '#assistant .ah{display:grid!important;grid-template-columns:46px 1fr 36px 36px 36px;grid-template-rows:auto auto;column-gap:8px;row-gap:2px;align-items:center;padding:16px 14px 16px 18px!important}'+
  '#assistant .ah .avatar{grid-column:1;grid-row:1/3;width:42px!important;height:42px!important;padding:6px!important;border-radius:14px!important;background:#fff!important;box-shadow:0 4px 14px rgba(0,20,40,.28)}'+
  '#assistant .ah .t{grid-column:2;grid-row:1;align-self:end;margin:0!important;font:700 16px/1.2 '+HD+'!important;letter-spacing:-.01em}'+
  '#assistant .ah .s{grid-column:2;grid-row:2;align-self:start;display:inline-flex;align-items:center;gap:6px;font:500 11.5px '+BD+'!important;color:rgba(255,255,255,.8)!important}'+
  '#assistant .ah .s::before{content:"";width:7px;height:7px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 3px rgba(74,222,128,.28)}'+
  '#assistant .ah>button{grid-row:1/3;width:36px!important;height:36px!important;border-radius:11px!important;margin:0!important;padding:0!important;display:inline-grid!important;place-items:center;background-color:rgba(255,255,255,.14)!important;border:0!important;color:#fff!important;cursor:pointer;transition:background .15s}'+
  '#assistant .ah>button:hover{background-color:rgba(255,255,255,.28)!important}'+
  '#assistant .ah>button:nth-of-type(1){grid-column:3}#assistant .ah>button:nth-of-type(2){grid-column:4}#assistant .ah>button:nth-of-type(3){grid-column:5}'+
  '#assistant .ah>button svg{width:18px;height:18px;stroke:#fff}'+
  '#assistant .ah #aExpand,#assistant .ah #aClose{font-size:0!important;background-repeat:no-repeat!important;background-position:center!important;background-size:18px!important}'+
  '#assistant .ah #aExpand{background-image:'+ICO_EXP+'!important}#assistant.big .ah #aExpand{background-image:'+ICO_MIN+'!important}'+
  '#assistant .ah #aClose{background-image:'+ICO_X+'!important}'+
  '#aBody{padding:18px 18px 12px!important;scroll-behavior:smooth}'+
  '#aBody .bub{max-width:88%!important;font-size:13.5px!important;line-height:1.55!important}'+
  '#aBody .bub:not(.me){box-shadow:0 2px 8px rgba(15,34,51,.06)!important}'+
  '#aFoot,#assistant .af{background:#fff!important;border-top:1px solid #e4ecf2!important;padding:14px 16px 16px!important}'+
  '#assistant .af input,#assistant .af textarea{border:1.5px solid #dbe5ee!important;border-radius:12px!important;padding:11px 13px!important;font:500 13.5px '+BD+'!important;background:#f9fbfd!important;outline:none;transition:border-color .15s,box-shadow .15s}'+
  '#assistant .af input:focus,#assistant .af textarea:focus{border-color:#0653A1!important;box-shadow:0 0 0 3px rgba(6,83,161,.14)!important;background:#fff!important}'+
  '#assistant .af button{border-radius:12px!important;padding:11px 14px!important;background:linear-gradient(135deg,#0653A1,#0a74c2)!important;font:700 13px '+BD+'!important;box-shadow:0 6px 16px rgba(6,83,161,.25)}'+
  'html body .pwp-box{border-radius:22px!important;background:#fff}'+
  'html body .pwp-head{background:linear-gradient(135deg,#00415E,#0653A1 72%,#00A0C1)!important;border-bottom:0!important;padding:16px 22px!important;align-items:center!important;flex-wrap:nowrap!important}'+
  'html body .pwp-name{font:700 19px '+HD+'!important;color:#fff!important;letter-spacing:-.01em}'+
  'html body .pwp-meta{gap:8px!important;margin-top:6px!important}'+
  'html body .pwp-meta .pwp-em,html body .pwp-meta .pwp-ph{color:#fff!important;background:rgba(255,255,255,.14);border-radius:999px;padding:3px 11px;font:500 12px '+BD+'!important}'+
  'html body .pwp-meta .pwp-em:hover,html body .pwp-meta .pwp-ph:hover{background:rgba(255,255,255,.26);text-decoration:none}'+
  'html body .pwp-move{background:rgba(255,255,255,.96);border:0!important;border-radius:11px!important;padding:8px 12px!important;font-weight:600;color:#0f2233}'+
  'html body .pwp-count{color:rgba(255,255,255,.85)!important;font:600 12.5px '+MN+'!important;background:rgba(255,255,255,.14);border-radius:999px;padding:4px 11px}'+
  'html body .pwp-x{background:rgba(255,255,255,.16)!important;color:#fff!important;width:34px!important;height:34px!important;border-radius:11px!important}'+
  'html body .pwp-x:hover{background:rgba(255,255,255,.3)!important}'+
  'html body .pwp-summary{background:#f6f9fc!important;padding:18px 18px 22px!important;gap:14px!important;border-right:1px solid #e4ecf2!important}'+
  'html body .pwp-sum-top{background:#fff;border:1px solid #e4ecf2;border-radius:18px;padding:16px;gap:14px;align-items:center;box-shadow:0 2px 10px rgba(15,34,51,.05)}'+
  'html body .pwp-sum-top .cav,html body .pwp-sum-top .cav-fb{width:64px!important;height:64px!important;flex-shrink:0;box-shadow:0 0 0 3px #fff,0 0 0 5px #bfe3f0;background:#bfe3f0}'+
  'html body .pwp-sum-chips{gap:6px!important}'+
  'html body .pwp-sum-chips .chip{background:#eaf3fb!important;color:#0653A1!important;border:0!important;border-radius:999px!important;padding:4px 11px!important;font:600 11.5px '+BD+'!important}'+
  'html body .pwp-sum-chips .chip[title*="alary"]{background:#e6f6ee!important;color:#0b7a4a!important}'+
  'html body .pwp-li{display:inline-flex;align-items:center;gap:5px;align-self:flex-start;background:#0A66C2;color:#fff!important;border-radius:999px;padding:5px 13px;font:700 11.5px '+BD+'!important;text-decoration:none!important}'+
  'html body .pwp-li:hover{background:#0653A1}'+
  'html body .pwp-sum-acts{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important}'+
  'html body .pwp-sum-acts .btn-ghost{display:flex;align-items:center;justify-content:center;text-align:center;padding:10px 8px!important;border-radius:12px!important;background:#fff!important;border:1.5px solid #dbe5ee!important;color:#0653A1!important;font:700 12px '+BD+'!important;text-decoration:none;transition:all .15s}'+
  'html body .pwp-sum-acts .btn-ghost:hover{background:#0653A1!important;color:#fff!important;border-color:#0653A1!important;transform:translateY(-1px)}'+
  'html body .pwp-comments{background:#fff;border:1px solid #e4ecf2!important;border-radius:18px;padding:14px 16px!important;margin:0!important;box-shadow:0 2px 10px rgba(15,34,51,.04)}'+
  'html body .pwp-comments-h{display:flex;align-items:center;justify-content:space-between;cursor:pointer;margin:0 0 10px!important;color:#0f2233!important;font:800 11.5px '+BD+'!important;letter-spacing:.07em!important;user-select:none}'+
  'html body .pwp-comments-h::before{content:"";width:4px;height:14px;border-radius:2px;background:linear-gradient(#0653A1,#00A0C1);margin-right:9px}'+
  'html body .pwp-comments-h::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid #8aa0b3;border-bottom:2px solid #8aa0b3;transform:rotate(45deg);transition:transform .2s;margin-top:-3px}'+
  'html body .pwp-comments.wx9-c .pwp-comments-h{margin-bottom:0!important}'+
  'html body .pwp-comments.wx9-c .pwp-comments-h::after{transform:rotate(-45deg);margin-top:0}'+
  'html body .pwp-comments.wx9-c>*:not(.pwp-comments-h){display:none!important}'+
  'html body .pwdoc{display:flex!important;align-items:center;gap:10px;padding:9px 0!important;border-bottom:1px solid #eef3f7!important}'+
  'html body .pwdoc:last-child{border-bottom:0!important}'+
  'html body .pwdoc::before{content:"";width:9px;height:9px;border-radius:50%;background:#cbd6df;flex-shrink:0}'+
  'html body .pwdoc.wx9-ok::before{background:#22b573;box-shadow:0 0 0 3px rgba(34,181,115,.2)}'+
  'html body .pwdoc .dn{font:700 12.5px '+BD+'!important;color:#0f2233!important;min-width:0}'+
  'html body .pwdoc .ds{font:500 11.5px '+BD+'!important;color:#6b7c8a!important;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}'+
  'html body .pwdoc .btn-ghost{flex-shrink:0;padding:6px 11px!important;border-radius:10px!important;font:700 11.5px '+BD+'!important;border:1.5px solid #dbe5ee!important;background:#fff!important;color:#0653A1!important;white-space:nowrap}'+
  'html body .pwdoc .btn-ghost:hover{background:#0653A1!important;color:#fff!important;border-color:#0653A1!important}'+
  'html body #pwpDocs{overflow:visible!important;max-height:none!important;display:block!important}'+
  'html body .pwdoc{display:grid!important;grid-template-columns:12px minmax(0,1fr) auto;grid-template-rows:auto auto;column-gap:12px;row-gap:2px;align-items:center;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;margin:0!important;padding:13px 2px!important;border-bottom:1px solid #eef3f7!important}'+
  'html body .pwdoc:last-child{border-bottom:0!important;padding-bottom:4px!important}'+
  'html body .pwdoc::before{grid-column:1;grid-row:1/3;align-self:center;justify-self:center}'+
  'html body .pwdoc>.dn{grid-column:2;grid-row:1;align-self:end;margin:0!important;line-height:1.25}'+
  'html body .pwdoc>.ds{grid-column:2;grid-row:2;align-self:start;margin:0!important;white-space:normal!important;line-height:1.3}'+
  'html body .pwdoc>.wx9-acts{grid-column:3;grid-row:1/3;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}'+
  'html body .pwdoc>.wx9-acts.wx9-multi{grid-column:2/-1;grid-row:3;justify-content:flex-start;margin-top:8px}'+
  'html body .pwdoc .btn-ghost{margin:0!important;box-shadow:none!important}'+
  'html body .pwp-cmt{background:#f6f9fc!important;border:1px solid #eaf0f5;border-radius:12px!important;padding:10px 12px!important}'+
  'html body .pwp-comments-list{max-height:200px!important;padding-right:2px}'+
  'html body .pwp-comment-add textarea{border:1.5px solid #dbe5ee!important;border-radius:12px!important;background:#f9fbfd;padding:10px 12px!important;outline:none}'+
  'html body .pwp-comment-add textarea:focus{border-color:#0653A1!important;box-shadow:0 0 0 3px rgba(6,83,161,.14);background:#fff}'+
  'html body .pwp-comment-add .btn-primary{border-radius:11px!important;background:linear-gradient(135deg,#0653A1,#0a74c2)!important;color:#fff!important;border:0!important;font-weight:700}'+
  'html body .pwp-body{background:#fff}'+
  'html body .pwp-doc{border-radius:14px!important;border:1px solid #e4ecf2!important;box-shadow:inset 0 0 0 1px rgba(15,34,51,.02)}'+
  'html body .pwp-nav{background:#eaf3fb!important;color:#0653A1!important;border-radius:12px!important}html body .pwp-nav:hover{background:#0653A1!important;color:#fff!important}';
  var st=document.createElement('style');st.id='wx9-css';st.textContent=css;document.head.appendChild(st);

  function tidy(){
    var s=document.querySelector('#assistant .ah .s');
    if(s){var t=(s.textContent||'').trim();var n=t.replace(/^[\s·•\-]+/,'');if(n){n=n.charAt(0).toUpperCase()+n.slice(1);if(n!==t)s.textContent=n}}
    Array.prototype.forEach.call(document.querySelectorAll('.pwdoc'),function(d){
      var ds=d.querySelector('.ds');var tx=ds?(ds.textContent||'').trim():'';
      var ok=tx&&!/^(not |no )/i.test(tx);d.classList.toggle('wx9-ok',!!ok)});
    Array.prototype.forEach.call(document.querySelectorAll('.pwdoc'),function(d){
      if(d.querySelector(':scope>.wx9-acts'))return;
      var bs=Array.prototype.filter.call(d.children,function(c){return c.tagName==='BUTTON'||c.tagName==='A'||/btn/.test(c.className)});
      if(!bs.length)return;
      var w=document.createElement('div');w.className='wx9-acts'+(bs.length>1?' wx9-multi':'');
      d.appendChild(w);bs.forEach(function(b){w.appendChild(b)})});
    Array.prototype.forEach.call(document.querySelectorAll('.pwp-comments-h:not([data-wx9])'),function(h){
      h.setAttribute('data-wx9','1');
      h.addEventListener('click',function(){h.parentElement.classList.toggle('wx9-c')})});
  }
  var t=null;function tick(){if(t)return;t=setTimeout(function(){t=null;try{tidy()}catch(e){}},250)}
  new MutationObserver(tick).observe(document.body,{childList:true,subtree:true,characterData:true});tick();
})();
