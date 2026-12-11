/* wa2.js — WhatsApp conversation panel for a candidate (opens from the candidate drawer). Sending is gated server-side. */
(function(){
  'use strict';
  const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Approved templates usable by this number. Add new ones here once Meta approves them for the sending account.
  const TEMPLATES=[
    {name:'bienvenida_video_weai',lang:'es_MX',label:'Invitación a video entrevista (bienvenida)',params:['Nombre','Posición','Enlace de la video entrevista'],
     preview:'Hola {1}, gracias por tu interés en la posición {2} de Wexpand. Para continuar con tu proceso, te pedimos grabar una breve video entrevista en este enlace: {3} …'}
  ];
  // Respuestas rápidas (banco del equipo). Solo para mensaje libre (dentro de 24 h de una respuesta). Se insertan en el cuadro y se pueden editar antes de enviar.
  let QUICK=[{"label": "Vacante cerrada (respuesta)","text": "¡Gracias! Desgraciadamente, ya se cerró la vacante, pero cualquier otra oportunidad te la hago llegar. Igual nos quedamos con tu CV para poder contactarte rápido en cuanto algo se abra. ¡Muchas gracias de verdad por el interés!"},{"label": "Vacante cerrada (aviso)","text": "¡Hola! Para mantenerte actualizado(a), nos acaban de avisar que, desgraciadamente, ya se cerró la vacante, pero cualquier otra oportunidad te la hago llegar. Igual nos quedamos con tu CV para poder contactarte rápido en cuanto algo se abra. ¡Muchas gracias de verdad por el interés!"},{"label": "Posición en pausa","text": "¡Súper! La posición ahorita está en pausa; en cuanto se reactive, te estaremos contactando. ¡Muchas gracias por tu mensaje e interés!"},{"label": "Sin posición similar","text": "¡Hola! Por el momento no tenemos alguna posición similar en esa industria, pero puedes dejarme tu CV y en cuanto se abra algo te contactamos."},{"label": "Seguimiento por correo (hoy)","text": "Súper, te daré seguimiento el día de hoy por correo."},{"label": "Correo con actualizaciones","text": "Te acabamos de mandar un correo con actualizaciones. Cualquier duda o retroalimentación que necesites, ¡quedo atenta!"},{"label": "Revisar spam","text": "Puede ser que te haya llegado a spam el correo; revísalo y si no, me dices para reenviarlo."},{"label": "¿A qué posición aplicaste?","text": "Súper, ¿a qué posición aplicaste y cuál es tu nombre?"},{"label": "Pedir nombre","text": "Excelente, ¿cuál es tu nombre para buscarte directamente y darte seguimiento?"},{"label": "¿Reubicación?","text": "Súper! ¿Estás abierto(a) a reubicarte?"},{"label": "Aplicar por Indeed","text": "¡Hola! Te enviamos un mensaje por Indeed para que aplicaras directamente a la posición. ¿Lo pudiste hacer?"},{"label": "Inglés: cliente en EE. UU.","text": "Sí, ya que nuestro cliente es de Estados Unidos y se necesita para la comunicación diaria."},{"label": "Inglés: nivel conversacional","text": "Te platico que para esta posición, debido a que es para un cliente en Estados Unidos, sí necesitamos a alguien con un nivel conversacional, ya que la comunicación sería totalmente en inglés con ellos."},{"label": "Enviar enlace","text": "Claro que sí, te dejo el link por aquí: "},{"label": "Recibir CV","text": "Si quieres enviarme tu CV por aquí, yo lo subo directamente."}];
  
  const TPL_TEXT={
    siguientes_pasos_wexpandcito:'¡Hola {1}! 👋 Soy Wexpandcito, el asistente virtual del equipo de reclutamiento de Wexpand. Gracias por aplicar a la posición {2}. Te dejo los siguientes pasos a seguir:\n\n1) Video entrevista: {3}\n\n2) Evaluación WTIM (psicometría): {4}\n\nEl reclutador de esta posición es {5}, a quien conocerás más adelante. También te enviamos un correo con estos mismos enlaces. Si tienes alguna duda, házmelo saber por aquí. 😊',
    bienvenida_video_weai:'Hola {1}, gracias por tu interés en la posición {2} de Wexpand. Para continuar con tu proceso, te pedimos grabar una breve video entrevista en este enlace: {3}'
  };
  function linkify(s){return e(s).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener" style="color:#0653A1;word-break:break-all">$1</a>');}
  function tplText(m){const p=m.template_params||[];const base=TPL_TEXT[m.template_name];if(!base)return '<i>[plantilla '+e(m.template_name)+']</i> '+linkify(p.join(' · '));return linkify(base.replace(/\{(\d+)\}/g,(x,n)=>p[Number(n)-1]!=null?String(p[Number(n)-1]):x));}
  async function loadQuick(){try{const r=await sb.from('wa_quick_replies').select('id,label,text').order('sort',{ascending:true}).order('created_at',{ascending:true});if(r&&r.data&&r.data.length)QUICK=r.data.map(x=>({id:x.id,label:x.label,text:x.text}));}catch(x){}}
  function fillQuick(){const q=document.getElementById('waQuick');if(!q)return;q.innerHTML='<option value="">Respuestas rápidas…</option>'+QUICK.map((x,i)=>'<option value="'+i+'">'+e(x.label)+'</option>').join('');}
  function wireQuickBtns(){
    const s=document.getElementById('waQSave'),d=document.getElementById('waQDel');
    if(s)s.onclick=async()=>{const bd=document.getElementById('waBody');const text=((bd&&bd.value)||'').trim();if(!text){alert('Escribe primero el mensaje que quieres guardar.');return;}const label=(prompt('Nombre corto para esta respuesta rápida:','')||'').trim();if(!label)return;const r=await sb.from('wa_quick_replies').insert({label:label.slice(0,80),text:text.slice(0,1500),sort:1000});if(r.error){alert('No se pudo guardar: '+r.error.message);return;}await loadQuick();fillQuick();alert('Guardada en respuestas rápidas.');};
    if(d)d.onclick=async()=>{const list=QUICK.filter(x=>x.id);const n=prompt('Escribe el número de la respuesta que quieres quitar:\n'+list.map((x,i)=>(i+1)+') '+x.label).join('\n'));const k=Number(n);if(!k||k<1||k>list.length)return;if(!confirm('¿Quitar "'+list[k-1].label+'"?'))return;const r=await sb.from('wa_quick_replies').delete().eq('id',list[k-1].id);if(r.error){alert('No se pudo quitar: '+r.error.message);return;}await loadQuick();fillQuick();};
  }
  setTimeout(loadQuick,1500);
  const STAT={draft:'Draft',approved:'Approved',rejected:'Rejected',sent:'Sent',delivered:'Delivered',read:'Read',failed:'Failed',received:''};
  let cur=null;
  /* Cola "necesita humano": mensajes de WhatsApp que Wexpandcito no resolvió */
  (function(){
  var rows=[],btn=null,box=null,sq='',sr='';
  function paintBtn(){
    if(!btn){btn=document.createElement('button');btn.id='waHandBtn';btn.type='button';
      /* boton redondo con logo de WhatsApp, a la izquierda del Wexpandcito (.fab: right 22px, 60x60) */
      btn.style.cssText='position:fixed;right:94px;bottom:22px;z-index:71;width:60px;height:60px;padding:0;border-radius:50%;border:1px solid #d7e3ec;background:#fff;cursor:pointer;box-shadow:0 8px 24px rgba(0,40,80,.28);display:none;align-items:center;justify-content:center;transition:transform .12s';
      btn.onmouseenter=function(){btn.style.transform='scale(1.06)';};btn.onmouseleave=function(){btn.style.transform='';};
      btn.innerHTML='<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path fill="#25D366" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3z"/><path fill="#fff" d="M22.6 18.9c-.4-.2-2.1-1-2.4-1.1-.3-.1-.6-.2-.8.2-.2.4-.9 1.1-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.4-.6.1-.2.1-.5 0-.7l-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-1 .5-.3.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.2 2.6 4 6.4 5.6 2.6 1.1 3.3.9 4.2.8.8-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5z"/></svg><span id="waHandCnt" style="position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#e5484d;color:#fff;font:700 12px/22px system-ui,sans-serif;box-shadow:0 0 0 2px #fff"></span>';
      btn.onclick=function(){if(box&&box.style.display!=='none'){box.style.display='none';}else{paintBox();}};document.body.appendChild(btn);}
    var cnt=document.getElementById('waHandCnt'); if(cnt) cnt.textContent=rows.length>99?'99+':String(rows.length);
    btn.title='WhatsApp: '+rows.length+' por atender'; btn.setAttribute('aria-label',btn.title);
    btn.style.display=rows.length?'flex':'none';
    if(box&&box.style.display!=='none')paintBox();
  }
  function sugg(r){ if(r.candidate_id||!(r.suggest_name||r.suggest_position||r.suggest_candidate_name)) return ''; var p=[]; if(r.suggest_name) p.push('nombre: '+r.suggest_name); if(r.suggest_position) p.push('posición: '+r.suggest_position); if(r.suggest_candidate_name) p.push('candidato en WeAI: '+r.suggest_candidate_name); return '<div style="margin:4px 0;padding:6px 8px;background:#f3f8fc;border-radius:8px;color:#33414d;font-size:12px"><b>Posible</b> · '+e(p.join(' · '))+(r.suggest_candidate_id?' <button data-link="'+e(r.id)+'" style="margin-left:6px;padding:2px 10px;border:1px solid #0b6bcb;color:#0b6bcb;background:#fff;border-radius:999px;font-size:11.5px;cursor:pointer">Enlazar</button>':'')+'</div>'; }
function paintBox(){
    if(!box){box=document.createElement('div');box.id='waHandBox';box.style.cssText='position:fixed;right:22px;bottom:94px;z-index:9998;width:min(440px,calc(100vw - 32px));max-height:72vh;overflow:auto;background:#fff;border:1px solid #e4ecf2;border-radius:16px;box-shadow:0 12px 40px rgba(15,34,51,.28);padding:10px;font-size:13px;color:#0f2233';document.body.appendChild(box);
      box.onclick=function(ev){var t=ev.target;var lid=t.getAttribute&&t.getAttribute('data-link'); if(lid){var lr=rows.find(function(x){return x.id===lid;}); if(lr&&confirm('¿Enlazar este número con '+(lr.suggest_candidate_name||'el candidato sugerido')+'?')){sb.rpc('wa_link_suggestion',{p_phone_key:String(lr.phone||'').replace(/\D/g,'').slice(-10),p_candidate_id:lr.suggest_candidate_id,p_application_id:lr.suggest_application_id}).then(function(){load();box.style.display='none';});} return;} var did=t.getAttribute&&t.getAttribute('data-done');var oid=t.getAttribute&&t.getAttribute('data-open');
        if(did){sb.rpc('wa_resolve_human',{p_id:did}).then(function(){load();});}
        if(oid){var r=rows.find(function(x){return x.id===oid;});if(r){box.style.display='none';open(r.candidate_id,r.full_name,r.phone,String(r.full_name||'').trim().split(/\s+/)[0]||'',r.application_id);}}
      };}
    box.style.display='block';
    var fq0=document.getElementById('waQ'),hadF=!!fq0&&document.activeElement===fq0; var nrm=function(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}; var rcs={}; rows.forEach(function(r){if(r.recruiter_name)rcs[r.recruiter_name]=1;}); var vis=rows.filter(function(r){ if(sr==='__none'){if(r.recruiter_name)return false;} else if(sr&&r.recruiter_name!==sr)return false; if(!sq)return true; var h=nrm([r.full_name,r.phone,r.mensaje_candidato,r.position_title,r.recruiter_name,r.intent].join(' ')); var d=String(r.phone||'').replace(/\D/g,''); return nrm(sq).split(/\s+/).filter(Boolean).every(function(w){var wd=w.replace(/\D/g,''); return h.indexOf(w)>=0||(wd.length>2&&d.indexOf(wd)>=0);}); }); box.innerHTML='<div id="wxHdr" style="position:sticky;top:-10px;z-index:3;margin:-10px -10px 10px;padding:14px 16px 12px;background:linear-gradient(135deg,#12395b,#1f56a6)!important;color:#fff!important;border-radius:16px 16px 0 0"><div style="display:flex;align-items:center;gap:10px"><div style="font-weight:700;font-size:15px;line-height:1.25;color:#fff!important">Mensajes de WhatsApp que necesitan a una persona</div><span style="margin-left:auto;flex:none;background:rgba(255,255,255,.2);color:#fff;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700">'+rows.length+'</span></div>'+(window.__wxBarHtml?window.__wxBarHtml():'')+'</div><div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap"><input id="waQ" type="search" placeholder="Buscar nombre, teléfono, posición, mensaje…" value="'+e(sq)+'" style="flex:1 1 180px;min-width:0;padding:9px 12px;border:1px solid #dbe5ee;background:#f6f9fc;border-radius:10px;font:inherit;font-size:13px"><select id="waR" style="padding:9px 10px;border:1px solid #dbe5ee;background:#f6f9fc;border-radius:10px;font:inherit;font-size:13px"><option value="">Todos los reclutadores</option>'+Object.keys(rcs).sort().map(function(nm){return '<option value="'+e(nm)+'"'+(sr===nm?' selected':'')+'>'+e(nm)+'</option>';}).join('')+'<option value="__none"'+(sr==='__none'?' selected':'')+'>Sin reclutador</option></select></div><div style="color:#8a97a3;font-size:11.5px;margin-bottom:4px">'+vis.length+' de '+rows.length+'</div>'+(window.__wxPrevBox?window.__wxPrevBox():'')+(vis.length?vis.map(function(r){return window.__wxRow(r,sugg);}).join(''):'<div style="text-align:center;color:#6b8294;padding:28px 0">Nada pendiente.</div>'); var q2=document.getElementById('waQ'),r2=document.getElementById('waR'); if(q2){q2.oninput=function(){sq=q2.value;paintBox();}; if(hadF){q2.focus();q2.setSelectionRange(q2.value.length,q2.value.length);}} if(r2)r2.onchange=function(){sr=r2.value;paintBox();};
  }
  function load(){try{sb.from('wa_handoff_queue').select('*').order('created_at',{ascending:false}).limit(300).then(function(r){rows=(r&&r.data)||[];paintBtn();},function(){});}catch(x){}}
  setTimeout(load,3000);setInterval(load,120000);
})();

  const VIDEO_BASE='https://videointerviews.wexpandmx.com';
  async function lastApp(candId,appId){
    let q=sb.from('applications').select('id,position_id,positions(title,video_enabled)');
    q=appId?q.eq('id',appId):q.eq('candidate_id',candId).order('updated_at',{ascending:false}).limit(1);
    const r=await q;
    return (r.data&&r.data[0])||null;
  }
  // Enlace de la video entrevista de la posición (mismo que usa el correo de bienvenida: kit activo más reciente).
  async function videoLink(app){
    try{
      if(!app||!app.position_id||(app.positions&&app.positions.video_enabled===false))return '';
      const r=await sb.from('interview_kits').select('share_token').eq('position_id',app.position_id).not('share_token','is',null).order('is_active',{ascending:false}).order('created_at',{ascending:false}).limit(1);
      const t=r.data&&r.data[0]&&r.data[0].share_token;
      return t?(VIDEO_BASE+'/interview.html?k='+t):'';
    }catch(x){return '';}
  }
  async function load(candId){
    const r=await sb.from('wa_messages').select('*').eq('candidate_id',candId).order('created_at',{ascending:true}).limit(300);
    return r.data||[];
  }
  function bubble(m){
    const out=m.direction==='out';
    const st=out?('<span style="font-size:10.5px;opacity:.75;margin-left:8px">'+(STAT[m.status]||'')+'</span>'):'';
    let body=m.kind==='template'?tplText(m):linkify(m.body);
    const md=m.raw&&m.raw.media;
    if(md&&md.path){
      const ty=String(md.mime||''),cap=String(m.body||'').replace(/^\[(sticker|imagen|video|nota de voz|documento)\]\s*/,'');
      const pa=e(md.path);let el2;
      if(/^image\//.test(ty))el2='<img data-wxm="'+pa+'" alt="" style="display:block;max-width:'+(m.raw.type==='sticker'?'140':'240')+'px;max-height:260px;border-radius:10px;min-height:60px;min-width:60px">';
      else if(/^video\//.test(ty))el2='<video data-wxm="'+pa+'" controls preload="metadata" style="display:block;max-width:260px;border-radius:10px"></video>';
      else if(/^audio\//.test(ty))el2='<audio data-wxm="'+pa+'" controls preload="none" style="display:block;max-width:240px"></audio>';
      else el2='<a data-wxm="'+pa+'" target="_blank" rel="noopener" style="font-weight:600">Open file '+e(md.name||'')+'</a>';
      body=el2+'<div style="margin-top:4px"><a data-wxm="'+pa+'" data-wxdl="'+e(md.name||String(md.path).split('/').pop())+'" target="_blank" rel="noopener" style="font-size:11.5px;font-weight:600">Download</a></div>'+(cap&&m.raw.type!=='sticker'?'<div style="margin-top:6px">'+linkify(cap)+'</div>':'');
    }
    if(m.raw&&m.raw.type==='reaction')body='<span style="font-size:26px;line-height:1">'+e(String(m.body||'').replace('[reaction] ',''))+'</span> <span style="font-size:11px;color:#6b8296">reacted</span>';
    return '<div style="display:flex;justify-content:'+(out?'flex-end':'flex-start')+';margin:4px 0"><div style="max-width:78%;padding:8px 11px;border-radius:12px;font-size:13px;line-height:1.4;white-space:pre-wrap;word-break:break-word;background:'+(out?'#dcf3e4':'#eef1f4')+(m.status==='failed'?';border:1px solid #d9534f':'')+'">'+body
      +'<div style="font-size:10.5px;color:#6b8296;margin-top:3px">'+new Date(m.created_at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})+st+'</div>'
      +(m.error?'<div style="font-size:11px;color:#a03020;margin-top:2px">'+e(m.error)+'</div>':'')+'</div></div>';
  }
  async function open(candId,name,phone,firstName,appId){
    cur={candId:candId,name:name,phone:phone,firstName:firstName||(name||'').split(' ')[0]};
    const app=await lastApp(candId,appId);cur.app=app;cur.videoUrl=await videoLink(app);
    const ov=document.createElement('div');
    ov.style.cssText='position:fixed;inset:0;background:rgba(15,34,51,.55);z-index:10001;display:flex;align-items:center;justify-content:center;padding:16px';
    ov.innerHTML='<div style="background:#fff;border-radius:14px;max-width:560px;width:100%;height:min(86vh,720px);display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box"><div style="padding:14px 18px;border-bottom:1px solid #e6edf3;display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0;overflow-wrap:anywhere"><div style="font-weight:700;color:var(--navy);font-size:15px">'+e(name||'Candidate')+' · WhatsApp</div><div style="font-size:12px;color:#6b8296">'+e(phone||'No phone on file')+(app&&app.positions?(' · '+e(app.positions.title)):'')+'</div></div><button id="waX" style="border:none;background:#eef1f4;border-radius:8px;padding:6px 12px;cursor:pointer">Close</button></div><div id="waThread" style="flex:1;min-height:0;overflow:auto;padding:12px 18px"></div><div id="waComp" style="border-top:1px solid #e6edf3;padding:12px 18px;display:flex;flex-direction:column;gap:8px;min-width:0;max-height:55%;overflow-y:auto;box-sizing:border-box"></div></div>';
    document.body.appendChild(ov);
    const $=s=>ov.querySelector(s);
    $('#waX').onclick=()=>ov.remove();
    ov.addEventListener('click',ev=>{if(ev.target===ov)ov.remove();});
    function wxWinChip(lastIn){
const hd=ov.querySelector('#waX');const tl=hd&&hd.parentNode&&hd.parentNode.firstElementChild;if(!tl)return;
let w=ov.querySelector('#wxWin');if(!w){w=document.createElement('div');w.id='wxWin';w.style.cssText='margin-top:5px';tl.appendChild(w);}
function paint(){
const ms=lastIn?(new Date(lastIn.created_at).getTime()+24*3600*1000-Date.now()):-1;
const base='display:inline-block;padding:2px 10px;border-radius:999px;font-size:11.5px;font-weight:600;';
if(ms>0){const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);const low=ms<3*3600000;
w.innerHTML='<span style="'+base+(low?'background:#fff4e0;color:#9a5b00':'background:#e3f6ea;color:#14663a')+'">Ventana abierta · quedan '+h+' h '+m+' min</span>';}
else{w.innerHTML='<span style="'+base+'background:#fde8e8;color:#b42318">Ventana cerrada · solo plantillas aprobadas</span>';}
}
paint();clearInterval(w.__t);w.__t=setInterval(function(){if(!document.body.contains(ov)){clearInterval(w.__t);return;}paint();},30000);
}
async function paintThread(){
      const msgs=await load(candId);cur.msgs=msgs;
      const lastIn=[...msgs].reverse().find(m=>m.direction==='in');
      cur.window=!!lastIn&&(Date.now()-new Date(lastIn.created_at).getTime()<24*3600*1000);
wxWinChip(lastIn);
      $('#waThread').innerHTML=msgs.length?msgs.map(bubble).join(''):'<div class="muted" style="text-align:center;margin-top:30px;font-size:13px">No messages yet.</div>';
      $('#waThread').scrollTop=1e9;
      paintComposer();
    }
    function wxMediaType(f){const m=(f.type||'').toLowerCase(),n=(f.name||'').toLowerCase();
  if(m==='image/webp'||/\.webp$/.test(n))return{t:'sticker',max:512000,lbl:'500 KB'};
  if(/^image\/(jpeg|png)$/.test(m))return{t:'image',max:5242880,lbl:'5 MB'};
  if(/^video\/(mp4|3gpp)$/.test(m))return{t:'video',max:16777216,lbl:'16 MB'};
  if(/^audio\/(mpeg|mp4|aac|ogg|amr|x-m4a)$/.test(m)||/\.(mp3|m4a|aac|ogg|amr)$/.test(n))return{t:'audio',max:16777216,lbl:'16 MB'};
  if(/^audio\//.test(m)||/^video\/webm$/.test(m))return{err:'WhatsApp does not accept this audio/video format. Use MP3, M4A, AAC, OGG (opus), AMR or MP4.'};
  if(/^image\//.test(m))return{err:'Images must be JPG, PNG or WEBP (stickers).'};
  return{t:'document',max:20971520,lbl:'20 MB'};
}
async function wxUpload(f){
  const ext=((f.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,6))||'bin';
  const id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);
  const path='out/'+cur.app.id+'/'+id+'.'+ext;
  const r=await sb.storage.from('wa-media').upload(path,f,{contentType:f.type||'application/octet-stream',upsert:false});
  if(r.error)throw new Error('Upload failed: '+r.error.message);
  return path;
}
function wxAttach(){
  const host=$('#waFields');if(!host)return;
  const w=document.createElement('div');w.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-width:0';
  w.innerHTML='<button type="button" id="waAtt" style="padding:4px 10px;border:1px solid #1f8a4c;color:#1f8a4c;background:#fff;border-radius:999px;font-size:12px;cursor:pointer">Attach file</button><input type="file" id="waFile" hidden accept="image/jpeg,image/png,image/webp,video/mp4,video/3gpp,audio/mpeg,audio/mp4,audio/aac,audio/ogg,audio/amr,.mp3,.m4a,.aac,.ogg,.amr,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"><span id="waAttName" style="font-size:12px;color:#5a6f84;overflow-wrap:anywhere"></span><button type="button" id="waAttX" hidden style="padding:2px 8px;border:1px solid #8a97a3;color:#33414d;background:#fff;border-radius:999px;font-size:12px;cursor:pointer">Remove</button><div style="flex-basis:100%;font-size:11px;color:#6b7c8d">Photos, videos, audio, documents and stickers (WEBP, up to 500 KB). The text above is sent as the caption for photos, videos and documents.</div>';
  host.appendChild(w);
  const inp=w.querySelector('#waFile'),nm=w.querySelector('#waAttName'),x=w.querySelector('#waAttX'),er=$('#waErr');
  w.querySelector('#waAtt').onclick=()=>inp.click();
  /* wa-voice-recorder v1: botón para grabar nota de voz (se convierte a MP3/M4A/OGG compatibles con WhatsApp) */
  (function(){
    const att=w.querySelector('#waAtt'); if(!att||!navigator.mediaDevices||!window.MediaRecorder) return;
    const rb=document.createElement('button'); rb.type='button'; rb.id='waRec'; rb.style.cssText=att.style.cssText; rb.textContent='\u{1F399} Record voice';
    att.insertAdjacentElement('afterend',rb);
    let mr=null,chunks=[],stream=null,tick=null,t0=0,prev=null;
    const label=()=>{const s=Math.floor((Date.now()-t0)/1000);rb.textContent='\u23F9 Stop \u00B7 '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
    const clearPrev=()=>{if(prev){try{URL.revokeObjectURL(prev.src);}catch(_){} prev.remove(); prev=null;}};
    x.addEventListener('click',clearPrev);
    const loadLame=()=>new Promise((ok,ko)=>{ if(window.lamejs) return ok(); const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'; s.onload=ok; s.onerror=()=>ko(new Error('lame')); document.head.appendChild(s); });
    async function toMp3(blob){
      await loadLame();
      const ac=new (window.AudioContext||window.webkitAudioContext)();
      const buf=await ac.decodeAudioData(await blob.arrayBuffer()); ac.close&&ac.close();
      const ch=buf.getChannelData(0), sr=buf.sampleRate, pcm=new Int16Array(ch.length);
      for(let i=0;i<ch.length;i++){const s=Math.max(-1,Math.min(1,ch[i]));pcm[i]=s<0?s*32768:s*32767;}
      const enc=new lamejs.Mp3Encoder(1,sr,96), out=[]; const bs=1152;
      for(let i=0;i<pcm.length;i+=bs){const b=enc.encodeBuffer(pcm.subarray(i,i+bs)); if(b.length) out.push(new Uint8Array(b));}
      const e=enc.flush(); if(e.length) out.push(new Uint8Array(e));
      return new Blob(out,{type:'audio/mpeg'});
    }
    rb.onclick=async()=>{
      if(mr&&mr.state==='recording'){mr.stop();return;}
      try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){er.textContent='No microphone access. Allow the microphone for this site in your browser.';return;}
      const mt=['audio/mp4','audio/ogg;codecs=opus','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported(m))||'';
      chunks=[]; mr=new MediaRecorder(stream,mt?{mimeType:mt}:{});
      mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data);};
      mr.onstop=async()=>{
        clearInterval(tick); stream.getTracks().forEach(t=>t.stop()); rb.textContent='\u{1F399} Record voice'; rb.disabled=true; er.textContent='Preparing audio...';
        try{
          const raw=new Blob(chunks,{type:mr.mimeType||'audio/webm'}); const base=(mr.mimeType||'').toLowerCase(); let f;
          const stamp=new Date().toISOString().replace(/[-:T]/g,'').slice(0,12);
          if(base.indexOf('audio/mp4')===0) f=new File([raw],'voice-'+stamp+'.m4a',{type:'audio/mp4'});
          else if(base.indexOf('audio/ogg')===0) f=new File([raw],'voice-'+stamp+'.ogg',{type:'audio/ogg'});
          else f=new File([await toMp3(raw)],'voice-'+stamp+'.mp3',{type:'audio/mpeg'});
          if(f.size<2000){er.textContent='The recording is empty. Try again.';return;}
          const ty=wxMediaType(f); if(ty.err){er.textContent=ty.err;return;} if(f.size>ty.max){er.textContent='Recording too large (max '+ty.lbl+').';return;}
          er.textContent=''; window.__waFile=f; inp.value='';
          nm.textContent=f.name+' ('+ty.t+', '+Math.max(1,Math.round(f.size/1024))+' KB)'; x.hidden=false;
          clearPrev(); prev=document.createElement('audio'); prev.controls=true; prev.src=URL.createObjectURL(f); prev.style.cssText='height:32px;max-width:100%;margin-top:6px;display:block'; nm.insertAdjacentElement('afterend',prev);
        }catch(e){er.textContent='Could not prepare the audio: '+(e&&e.message||e);}
        finally{rb.disabled=false;}
      };
      mr.start(); t0=Date.now(); label(); tick=setInterval(label,500);
    };
  })();
  x.onclick=()=>{window.__waFile=null;inp.value='';nm.textContent='';x.hidden=true;};
  inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;const ty=wxMediaType(f);
    if(ty.err){er.textContent=ty.err;inp.value='';return;}
    if(f.size>ty.max){er.textContent='File too large for '+ty.t+' (max '+ty.lbl+').';inp.value='';return;}
    er.textContent='';window.__waFile=f;nm.textContent=f.name+' ('+ty.t+', '+Math.max(1,Math.round(f.size/1024))+' KB)';x.hidden=false;};
}
function paintComposer(){window.__waFile=null;
      const tpl=TEMPLATES.map((t,i)=>'<option value="'+i+'">'+e(t.label)+'</option>').join('');
      $('#waComp').innerHTML='<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-width:0"><select id="waMode" style="max-width:100%;padding:7px;border:1px solid #dfe5ec;border-radius:8px;font:inherit;font-size:13px"><option value="template">Approved template</option><option value="text"'+(cur.window?'':' disabled')+'>Free message'+(cur.window?'':' (needs a reply in the last 24 h)')+'</option></select><select id="waTpl" style="flex:1 1 200px;min-width:0;max-width:100%;text-overflow:ellipsis;padding:7px;border:1px solid #dfe5ec;border-radius:8px;font:inherit;font-size:13px">'+tpl+'</select></div><div id="waFields" style="display:flex;flex-direction:column;gap:6px;min-width:0"></div><div id="waErr" style="color:#a03020;font-size:12px;min-height:14px;overflow-wrap:anywhere"></div><div style="display:flex;justify-content:flex-end"><button id="waSend" style="padding:8px 16px;border:none;border-radius:8px;background:#1f8a4c;color:#fff;cursor:pointer;font-size:13px">Send</button></div>';
      const fields=()=>{
        const mode=$('#waMode').value;$('#waTpl').style.display=mode==='template'?'':'none';
        if(mode==='text'){$('#waFields').innerHTML='<select id="waQuick" style="width:100%;box-sizing:border-box;min-width:0;padding:7px;border:1px solid #dfe5ec;border-radius:8px;font:inherit;font-size:13px"><option value="">Respuestas rápidas…</option>'+QUICK.map((q,i)=>'<option value="'+i+'">'+e(q.label)+'</option>').join('')+'</select><textarea id="waBody" placeholder="Write a message…" style="width:100%;box-sizing:border-box;min-height:70px;padding:9px;border:1px solid #dfe5ec;border-radius:10px;font:inherit;font-size:13px"></textarea><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="waQSave" style="padding:4px 10px;border:1px solid #1f8a4c;color:#1f8a4c;background:#fff;border-radius:999px;font-size:12px;cursor:pointer">Guardar como respuesta rápida</button><button type="button" id="waQDel" style="padding:4px 10px;border:1px solid #8a97a3;color:#33414d;background:#fff;border-radius:999px;font-size:12px;cursor:pointer">Quitar una respuesta rápida</button></div>';wireQuickBtns();wxAttach();const qk=$('#waQuick');qk.onchange=()=>{if(qk.value==='')return;const bd=$('#waBody');bd.value=QUICK[Number(qk.value)].text;qk.value='';bd.focus();};return;}
        const t=TEMPLATES[Number($('#waTpl').value)];
        const defs=[cur.firstName||'',(cur.app&&cur.app.positions&&cur.app.positions.title)||'',cur.videoUrl||''];
        $('#waFields').innerHTML='<div style="font-size:12px;color:#5a6f84;line-height:1.4;white-space:normal;overflow-wrap:anywhere;word-break:break-word;background:#f5f8fb;border-radius:8px;padding:8px 10px">'+e(t.preview.replace(/\{(\d)\}/g,function(_,n){return '['+t.params[n-1]+']';}))+'</div>'+t.params.map((p,i)=>'<input data-p="'+i+'" value="'+e(defs[i]||'')+'" placeholder="'+e(p)+'" style="width:100%;box-sizing:border-box;min-width:0;padding:8px;border:1px solid #dfe5ec;border-radius:8px;font:inherit;font-size:13px">').join('');
      };
      $('#waMode').onchange=fields;$('#waTpl').onchange=fields;fields();
      $('#waSend').onclick=async()=>{
        const err=$('#waErr');err.textContent='';
        if(!cur.app){err.textContent='This candidate has no application to link the message to.';return;}
        const mode=$('#waMode').value;let args;
        if(mode==='text'){const b=($('#waBody').value||'').trim();if(!b&&!window.__waFile){err.textContent='Write a message or attach a file.';return;}args={p_application_id:cur.app.id,p_kind:'text',p_template:null,p_params:[],p_body:b};}
        else{const t=TEMPLATES[Number($('#waTpl').value)];const vals=[...ov.querySelectorAll('[data-p]')].map(x=>x.value.trim());if(vals.some(v=>!v)){err.textContent='Fill in every field.';return;}args={p_application_id:cur.app.id,p_kind:'template',p_template:t.name,p_params:vals,p_body:null};}
        const btn=$('#waSend');btn.disabled=true;btn.textContent='Sending…';
        try{
          const mf=(mode==='text')?window.__waFile:null;let q;
          if(mf){const ty=wxMediaType(mf);const path=await wxUpload(mf);q=await sb.rpc('wa_queue_media',{p_application_id:cur.app.id,p_type:ty.t,p_path:path,p_mime:mf.type||'',p_name:mf.name,p_caption:(ty.t==='audio'||ty.t==='sticker')?'':(args.p_body||'')});}
          else q=await sb.rpc('wa_queue_message',args);if(q.error||!(q.data&&q.data.ok))throw new Error((q.error&&q.error.message)||(q.data&&q.data.error)||'could not queue');
          const id=q.data.id;
          const d=await sb.rpc('wa_decide',{p_id:id,p_approve:true});if(d.error||!(d.data&&d.data.ok))throw new Error((d.error&&d.error.message)||(d.data&&d.data.error)||'could not approve');
          const s=await sb.functions.invoke('whatsapp-send',{body:{message_id:id}});
          const res=s.data||{};
          if(s.error||!res.ok){err.textContent=(res.error||(s.error&&s.error.message)||'send failed')+' — saved as approved, not sent.';}
          else{window.__waFile=null;if(window.toast)toast('WhatsApp message sent');}
        }catch(x){err.textContent=String(x.message||x);}
        btn.disabled=false;btn.textContent='Send';
        await paintThread();
      };
    }
    await paintThread();
  }
  window.waOpen=open;

  // Add a WhatsApp button to the candidate drawer
  function inject(){
    try{
      const meta=document.getElementById('dMeta');const c=(typeof drawerCand!=='undefined'&&drawerCand)?drawerCand:window.drawerCand;if(!meta||!c)return;
      let b=document.getElementById('waBtn');
      if(!b){b=document.createElement('button');b.id='waBtn';b.textContent='WhatsApp';b.style.cssText='margin-left:10px;padding:3px 10px;border:1px solid #1f8a4c;color:#1f8a4c;background:#fff;border-radius:999px;font-size:12px;cursor:pointer';meta.appendChild(b);}
      b.onclick=ev=>{ev.stopPropagation();open(c.id,c.full_name,c.phone,c.first_name||String(c.full_name||'').replace(/^[^A-Za-z\u00C0-\u017F]+/,'').trim().split(/\s+/)[0]||'');};
    }catch(x){}
  }
  const orig=window.openDrawer;
  if(typeof orig==='function'){window.openDrawer=function(){const r=orig.apply(this,arguments);setTimeout(inject,0);setTimeout(inject,400);setTimeout(inject,1200);return r;};}

  // Tablero (Kanban): el enlace WhatsApp de cada tarjeta abre el panel de WeAI. Ctrl/Cmd/Shift + clic conserva WhatsApp Web.
  const firstOf=c=>c.first_name||String(c.full_name||'').replace(/^[^A-Za-z\u00C0-\u017F]+/,'').trim().split(/\s+/)[0]||'';
  document.addEventListener('click',function(ev){
    try{
      const a=ev.target.closest&&ev.target.closest('a[href^="https://wa.me/"]');
      if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.button!==0)return;
      let id=null,m=null;
      const card=a.closest('.pcard');
      const dg=card&&card.getAttribute('ondragstart');
      m=dg&&dg.match(/'([0-9a-f-]{36})'/);
      if(m)id=m[1];
      if(!id){const cv=a.parentElement&&a.parentElement.querySelector('[onclick*="pwPreviewOpen("]');const oc=cv&&cv.getAttribute('onclick');m=oc&&oc.match(/pwPreviewOpen\('([0-9a-f-]{36})'\)/);if(m)id=m[1];}
      if(!id||typeof pwApps==='undefined')return;
      const ap=pwApps.find(x=>x.id===id);const c=ap&&ap.candidates;
      if(!c||!c.id)return;
      ev.preventDefault();ev.stopPropagation();
      open(c.id,c.full_name,c.phone||a.getAttribute('href').replace('https://wa.me/',''),firstOf(c),id);
    }catch(x){}
  },true);
})();

/* wx24: filtro de seniority (años totales de experiencia) en Candidatos */
(function(){
  if(window.__wx24)return;window.__wx24=1;
  var R={junior:[0,2],semi:[2,5],senior:[5,10],lead:[10,null]};
  function wrap(){
    if(typeof sb==='undefined'||!sb.rpc||sb.rpc.__wx)return;
    var o=sb.rpc.bind(sb);
    var f=function(n,a){
      if(window.__wxSen&&(n==='search_candidates_v2'||n==='search_candidates')){
        var r=R[window.__wxSen];a=Object.assign({p_position:null},a||{},{p_min_years:r[0],p_max_years:r[1]});n='search_candidates_v3';
      }
      return o(n,a);
    };
    f.__wx=1;sb.rpc=f;
  }
  function inject(){
    wrap();
    var p=document.getElementById('acPosSel');
    if(!p||document.getElementById('wxSen'))return;
    var s=document.createElement('select');s.id='wxSen';s.className=p.className;s.style.cssText=p.style.cssText;s.style.marginLeft='8px';
    s.innerHTML='<option value="">Any seniority</option><option value="junior">Junior · 0–2 yrs</option><option value="semi">Semi-senior · 2–5 yrs</option><option value="senior">Senior · 5–10 yrs</option><option value="lead">Lead · 10+ yrs</option>';
    s.onchange=function(){window.__wxSen=s.value||null;try{acPage=0;acLoad();}catch(e){}};
    p.insertAdjacentElement('afterend',s);
  }
  setInterval(inject,1500);
})();

/* wx25: chats anteriores (archivo de casos atendidos) + diseno de tarjetas del panel "por atender" (v2) */
(function(){
  if(window.__wx25)return;window.__wx25=1;
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function chip(t,k){var m={gray:['#eef2f6','#41596b'],blue:['#e6f0fb','#0b5cad'],red:['#fde8e8','#b42318']}[k||'gray'];return '<span style="display:inline-block;max-width:100%;padding:2px 9px;border-radius:999px;background:'+m[0]+';color:'+m[1]+';font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:top">'+esc(t)+'</span>';}
  window.__wxRow=function(r,sugg){
    var nm=r.full_name||'Sin identificar',ph=String(r.phone||'');
    var ini=nm.replace(/[^A-Za-zÀ-ſ ]/g,'').trim().split(/\s+/).slice(0,2).map(function(w){return w.charAt(0);}).join('').toUpperCase()||'#';
    var hue=(parseInt(ph.replace(/\D/g,'').slice(-4)||'0',10)*47)%360;
    var why=r.security_flag?'Posible intento de manipulación':(r.intent||'otro');
    var when=String(r.created_at||'').slice(0,16).replace('T',' ');
    var chips=chip(why,r.security_flag?'red':'gray')+(r.position_title?' '+chip(r.position_title,'blue'):'')+(r.recruiter_name?' '+chip(r.recruiter_name,'gray'):'');
    return '<div style="margin:8px 0;padding:12px;border:1px solid #e6edf3;border-radius:14px;background:#fff;box-shadow:0 1px 2px rgba(15,34,51,.05)">'
    +'<div style="display:flex;align-items:center;gap:10px"><div style="flex:none;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;background:hsl('+hue+',60%,90%);color:hsl('+hue+',50%,28%)">'+esc(ini)+'</div><div style="min-width:0;flex:1"><div style="font-weight:700;font-size:14px;color:#0f2233;overflow-wrap:anywhere">'+esc(nm)+'</div><div style="font-size:12px;color:#6b8294">'+esc(ph)+'</div></div><div style="flex:none;font-size:11.5px;color:#8a97a3">'+esc(when)+'</div></div>'
    +'<div style="margin:10px 0 8px;padding:9px 11px;background:#f3f6f9;border-radius:4px 12px 12px 12px;color:#1d2b38;font-size:13px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere">'+esc(r.mensaje_candidato||'(sin texto)')+'</div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:6px">'+chips+'</div>'
    +sugg(r)
    +'<div style="margin-top:10px;display:flex;gap:8px">'
    +(r.candidate_id?'<button data-open="'+esc(r.id)+'" type="button" style="padding:7px 16px;border:1px solid #1f8a4c;background:#1f8a4c!important;color:#fff!important;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer">Abrir chat</button>':'')
    +'<button data-done="'+esc(r.id)+'" type="button" style="padding:7px 16px;border:1px solid #cfd9e2;background:#fff;color:#33414d;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer">Atendido</button></div></div>';
  };
  var btnCss='padding:6px 12px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14)!important;color:#fff!important;border-radius:999px;cursor:pointer;font-size:12px;font-weight:600;line-height:1.2';
  window.__wxBarHtml=function(){return '<div id="wxPrev" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button id="wxMove" type="button" style="'+btnCss+'">Mover a chats anteriores</button><button id="wxShow" type="button" style="'+btnCss+'">Ver chats anteriores</button></div>';};
  window.__wxPrevBox=function(){return '<div id="wxPrevList" style="display:'+(window.__wxPrevOpen?'block':'none')+';margin:6px 0 10px;padding:4px 12px;background:#f6f9fc;border:1px solid #e1eaf2;border-radius:12px">'+(window.__wxPrevHtml||'')+'</div>';};
  function setList(h){window.__wxPrevHtml=h;var l=document.getElementById('wxPrevList');if(l){l.innerHTML=h;l.style.display=window.__wxPrevOpen?'block':'none';}}
  document.addEventListener('click',async function(ev){
    var t=ev.target&&ev.target.closest?ev.target.closest('#wxMove,#wxShow'):null;if(!t)return;
    var box=document.getElementById('waHandBox');if(!box)return;
    if(t.id==='wxMove'){
      var ids=[].map.call(box.querySelectorAll('[data-done]'),function(e){return e.getAttribute('data-done');});
      ids=ids.filter(function(x,i){return x&&ids.indexOf(x)===i;});
      if(!ids.length){alert('No hay casos visibles.');return;}
      if(!confirm('¿Mover '+ids.length+' casos visibles a chats anteriores? Podrás verlos en "Ver chats anteriores".'))return;
      for(var i=0;i<ids.length;i++){try{await sb.rpc('wa_resolve_human',{p_id:ids[i]});}catch(e){}}
      box.style.display='none';return;
    }
    if(window.__wxPrevOpen){window.__wxPrevOpen=false;setList(window.__wxPrevHtml||'');return;}
    window.__wxPrevOpen=true;setList('<div style="padding:8px 0;color:#6b8294">Cargando…</div>');
    var r=await sb.from('wa_handoff_done').select('*').order('human_resolved_at',{ascending:false}).limit(100);
    var rows=r.data||[];
    setList(rows.length?rows.map(function(x){return '<div style="border-top:1px solid #e4ecf2;padding:8px 0"><b>'+esc(x.full_name||x.phone||'Sin identificar')+'</b> <span style="color:#6b8294">· '+esc(x.position_title||'')+' · atendido '+esc(String(x.human_resolved_at||'').slice(0,10))+'</span><div style="color:#41596b;font-size:12.5px">'+esc((x.mensaje_candidato||'').slice(0,140))+'</div></div>';}).join(''):'<div style="padding:8px 0;color:#6b8294">Aún no hay chats anteriores.</div>');
  },true);
})();

/* wx26: boton Llamar por WhatsApp en la lista por atender */
(function(){
  if(window.__wx26)return;window.__wx26=1; return; /* desactivado: sin WhatsApp Web, llamadas dentro de WeAI pendientes */
  var phones={},loadedAt=0;
  async function loadPhones(){
    if(Date.now()-loadedAt<60000)return;loadedAt=Date.now();
    try{var r=await sb.from('wa_handoff_queue').select('id,phone').limit(400);(r.data||[]).forEach(function(x){phones[x.id]=x.phone;});}catch(e){}
  }
  function mxNum(p){var d=String(p||'').replace(/\D/g,'');if(d.length===10)return '52'+d;if(/^521\d{10}$/.test(d))return '52'+d.slice(-10);return d;}
  setInterval(async function(){
    var b=document.getElementById('waHandBox');if(!b||b.style.display==='none')return;
    await loadPhones();
    [].forEach.call(b.querySelectorAll('[data-done]'),function(btn){
      if(btn.parentNode.querySelector('.wxCall'))return;
      var ph=phones[btn.getAttribute('data-done')];if(!ph)return;
      var a=document.createElement('a');a.className='wxCall';a.href='https://wa.me/'+mxNum(ph);a.target='_blank';a.rel='noopener';a.textContent='Llamar / abrir WhatsApp';a.title='Abre el chat en tu WhatsApp; toca el icono de llamada';a.style.cssText='margin-left:6px;font-size:12px;padding:3px 8px;border:1px solid #cdebd8;background:#f2fbf5;color:#1c7a3d;border-radius:8px;text-decoration:none;white-space:nowrap';
      btn.insertAdjacentElement('afterend',a);
    });
  },1200);
})();
