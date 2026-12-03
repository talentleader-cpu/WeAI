/* wx18: pulido global - tarjetas alineadas (Intake), icono de hoja en Job Descriptions, botones del mismo tamano, tipografia unificada (sin Bebas Neue) */
(function(){
  if(window.__wx18) return; window.__wx18=1;
  var ICON="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23275AAA' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/><path d='M14 3v5h5'/><path d='M9 13h6M9 17h6M9 9h2'/></svg>";
  var css=
  /* Intake: tarjetas de la misma altura, titulo a 2 lineas, botones siempre abajo y alineados */
  '.ik-cards{align-items:stretch}'+
  '.ik-card{display:flex;flex-direction:column;height:100%;box-sizing:border-box}'+
  '.ik-card>div:first-child{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;min-height:62px}'+
  '.ik-card .ct{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.2}'+
  '.ik-card .ik-schip{flex:none;margin-top:1px}'+
  '.ik-card .ik-meter{margin-top:2px}'+
  '.ik-card .ik-cactions{margin-top:auto;padding-top:6px;display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center}'+
  '.ik-card .ik-cactions button{height:34px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}'+
  /* Job Descriptions: icono de hoja y botones iguales */
  '.jdlib-ic{font-size:0!important;color:transparent!important;display:inline-flex!important;align-items:center;justify-content:center;width:40px!important;height:40px!important;flex:none;border-radius:10px!important;background:#eaf1fb url("data:image/svg+xml;utf8,'+ICON+'") center/22px no-repeat!important}'+
  '.jdlib-row{align-items:center;gap:14px}'+
  '.jdlib-row .btn-ghost{box-sizing:border-box;height:38px;min-width:92px;padding:0 16px;display:inline-flex;align-items:center;justify-content:center;font-size:13.5px;line-height:1;text-decoration:none}'+
  /* Tipografia unica: titulos en Bricolage Grotesque, texto en Instrument Sans (se elimina Bebas Neue) */
  '.bebas,.secttitle,.soon-card h3,.dh .dn,[style*="Bebas"]{font-family:"Bricolage Grotesque","Instrument Sans",system-ui,sans-serif!important;letter-spacing:-.01em!important;font-weight:700}';
  var st=document.createElement('style'); st.id='wx18-css'; st.textContent=css; document.head.appendChild(st);
})();
