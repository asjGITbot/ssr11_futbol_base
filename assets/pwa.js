(() => {
 const root=document.documentElement;
 const touch=matchMedia('(pointer:coarse)');
 function layout(){
  const w=innerWidth,h=innerHeight,s=Math.min(w,h),l=Math.max(w,h);
  const next=s<=600&&(l<=1100||touch.matches)?'phone':((s<=950&&l<=1366)||(touch.matches&&l<=1600))?'tablet':'desktop';
  root.dataset.device=next;
  dispatchEvent(new Event('ssr11-layout'));
 }
 addEventListener('resize',layout,{passive:true});layout();
 const nav=document.querySelector('.legal-nav');
 const icons=['M3 10 12 3l9 7v10h-6v-6H9v6H3z','M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0','M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z','M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7','M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6'];
 function icon(d){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','nav-icon');const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);svg.append(p);return svg;}
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 let pending=null,button=null;
 if(nav){
  [...nav.querySelectorAll('a')].forEach((a,i)=>{if(!icons[i])return;const label=document.createElement('span');label.textContent=a.textContent.trim();a.replaceChildren(icon(icons[i]),label);});
  button=document.querySelector('.cinema-header .install-cta');if(!button){button=document.createElement('button');button.type='button';button.className='install-pwa';nav.append(button);}button.hidden=true;const label=document.createElement('span');label.textContent='Instalar sitio web';button.replaceChildren(icon('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'),label);
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!standalone())button.hidden=false;
  button.addEventListener('click',async()=>{if(pending){const prompt=pending;pending=null;button.hidden=true;try{await prompt.prompt();const choice=await prompt.userChoice;if(choice.outcome!=='accepted')button.hidden=standalone();}catch(e){button.hidden=standalone();console.warn('SSR11 install',e);}}else if(ios){alert('En Safari, pulsa Compartir y luego Añadir a pantalla de inicio.');}else if(!standalone()){alert('Abre el menú del navegador y selecciona Instalar aplicación o Añadir a pantalla de inicio, si está disponible.');}});
 }
 addEventListener('beforeinstallprompt',event=>{event.preventDefault();pending=event;if(button&&!standalone())button.hidden=false;});
 addEventListener('appinstalled',()=>{pending=null;if(button)button.hidden=true;});
 if('serviceWorker' in navigator&&isSecureContext){const script=document.currentScript||document.querySelector('script[src$="assets/pwa.js"]');if(script){navigator.serviceWorker.register(new URL('../sw.js',script.src)).catch(e=>console.warn('SSR11 service worker',e));}}
})();
