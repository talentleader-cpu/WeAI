/* WeAI design layer 5: top bar like the approved demo (search + Day/Night switch + icon bell + secondary LinkedIn + primary New position). Re-uses existing handlers; removes nothing. */
(function(){
  if(window.__wx5)return;window.__wx5=1;
  var css=
  '#wx4-bar{display:none!important}'+
  '.topbar .wx5-search{display:flex;align-items:center;gap:8px;flex:1 1 220px;max-width:430px;margin-left:22px;background:#fff;border:1px solid #e4ecf2;border-radius:12px;padding:9px 12px;color:#5a6b78;font:500 13px "Instrument Sans",system-ui,sans-serif;cursor:pointer;text-align:left}'+
  '.topbar .wx5-search:hover{border-color:#96D4E7}'+
  '.topbar .wx5-search span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '.topbar .wx5-search kbd{font:500 10.5px "IBM Plex Mono",monospace;border:1px solid #e4ecf2;border-radius:6px;padding:1px 6px;color:#5a6b78;background:#f6f9fc}'+
  '.topbar .wx5-sw{display:inline-flex;background:#eef4f9;border:1px solid #e4ecf2;border-radius:12px;padding:3px;gap:2px}'+
  '.topbar .wx5-sw button{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;color:#5a6b78;border-radius:9px;padding:6px 10px;font:600 12px "Instrument Sans",system-ui,sans-serif;cursor:pointer}'+
  '.topbar .wx5-sw button[aria-pressed="true"]{background:#fff;color:#0f2233;box-shadow:0 1px 2px rgba(15,34,51,.12)}'+
  '.topbar #bellBtn.wx5-bell{width:38px;height:38px;border-radius:12px;display:inline-grid;place-items:center;background:#fff;border:1px solid #e4ecf2;padding:0!important;font-size:0!important;color:#0f2233}'+
  '.topbar #bellBtn.wx5-bell:hover{border-color:#96D4E7}'+
  '.topbar .wx5-sec{background:#fff!important;color:#0653A1!important;border:1px solid #0653A1!important}'+
  '.topbar .wx5-np{display:inline-flex;align-items:center;gap:6px}';
  var st=document.createElement('style');st.id='wx5-css';st.textContent=css;document.head.appendChild(st);
  var I={s:'<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    sun:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    bell:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    plus:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'};
  function night(){return document.documentElement.classList.contains('wx4-night')}
  function sync(){var sw=document.getElementById('wx5-sw');if(!sw)return;var n=night();sw.querySelector('.d').setAttribute('aria-pressed',n?'false':'true');sw.querySelector('.n').setAttribute('aria-pressed',n?'true':'false')}
  function build(){
    var tb=document.querySelector('.topbar');if(!tb||tb.getAttribute('data-wx5'))return;
    var title=tb.firstElementChild,right=tb.querySelector('span[style*="margin-left:auto"]')||tb.lastElementChild;
    if(!title||!right||title===right)return;
    tb.setAttribute('data-wx5','1');
    var sb=document.createElement('button');sb.type='button';sb.className='wx5-search';sb.setAttribute('aria-label','Search or jump to a section');
    sb.innerHTML=I.s+'<span>Search or jump to\u2026</span><kbd>\u2318K</kbd>';
    sb.onclick=function(){var k=document.getElementById('wx4-kb');k&&k.click()};
    tb.insertBefore(sb,right);
    var sw=document.createElement('div');sw.id='wx5-sw';sw.className='wx5-sw';sw.setAttribute('role','group');sw.setAttribute('aria-label','Theme');
    sw.innerHTML='<button type="button" class="d">'+I.sun+'Day</button><button type="button" class="n">'+I.moon+'Night</button>';
    sw.querySelector('.d').onclick=function(){if(night())document.getElementById('wx4-nb').click();setTimeout(sync,50)};
    sw.querySelector('.n').onclick=function(){if(!night())document.getElementById('wx4-nb').click();setTimeout(sync,50)};
    right.insertBefore(sw,right.firstChild);
    var bell=document.getElementById('bellBtn');
    if(bell){bell.classList.add('wx5-bell');Array.prototype.slice.call(bell.childNodes).forEach(function(n){if(n.nodeType===3)bell.removeChild(n)});bell.insertAdjacentHTML('afterbegin',I.bell);var c=document.getElementById('bellCnt');if(c){c.style.top='-6px';c.style.right='-6px'}}
    Array.prototype.forEach.call(right.querySelectorAll('button'),function(b){if(/LinkedIn/.test(b.textContent))b.classList.add('wx5-sec')});
    if(typeof window.openNewJob==='function'){var np=document.createElement('button');np.type='button';np.className='btn-primary wx5-np';np.innerHTML=I.plus+'New position';np.onclick=function(){window.openNewJob()};right.appendChild(np)}
    sync();
  }
  var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){build();sync()},150)}).observe(document.body,{childList:true,subtree:true});
  build();
})();
