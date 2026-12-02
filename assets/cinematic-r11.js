/* Keep existing master assets as fallback until both replacements are available. */
(() => {
 const script=document.currentScript;
 const body=document.body;
 if(!script||!body.classList.contains('cinematic-home'))return;
 const root=new URL('../img/masters/cinematic/',script.src);
 const bg=new Image();
 bg.onload=()=>body.classList.add('cinematic-bg-r11');
 bg.src=new URL('fondo_cancha_epica.webp',root).href;
 const ball=body.querySelector('.cinema-ball-wrap .cinema-ball');
 if(ball){
  const next=new Image();
  next.onload=()=>{ball.src=next.src;body.classList.add('cinematic-ball-r11');};
  next.src=new URL('balon_logo_ssr11_01.webp',root).href;
 }
})();
