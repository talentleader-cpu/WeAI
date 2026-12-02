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
