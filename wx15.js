/* wx15: tonos unificados en modo Night - banner de Home (azul brillante -> azul marino oscuro, a juego con la barra lateral) */
(function(){
  if(window.__wx15) return; window.__wx15=1;
  try{
    var s=document.createElement('style'); s.id='wx15-css';
    s.textContent=
      'html.wx4-night .wxh-today{filter:hue-rotate(180deg) invert(1) contrast(1.1905);background:linear-gradient(120deg,#101c2c 0%,#15263b 58%,#1a3047 100%)!important;border:1px solid rgba(120,160,225,.14);box-shadow:0 10px 30px rgba(0,0,0,.28)}'+
      'html.wx4-night .wxh-today::after{border-color:rgba(120,160,225,.10);box-shadow:0 0 0 40px rgba(120,160,225,.025),0 0 0 90px rgba(120,160,225,.015)}'+
      'html.wx4-night .wxh-today p{color:#b4c6d8}';
    document.head.appendChild(s);
  }catch(e){}
})();
