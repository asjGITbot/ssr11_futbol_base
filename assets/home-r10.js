/* R10: position relative to the existing free space, without moving the hero. */
(() => {
 const block=document.querySelector('.stable-r09 .cinema-social');
 const buttons=block?.querySelector('.social-grid');
 const footer=document.querySelector('.cinema-footer');
 const main=document.querySelector('.stable-r09 .cinema-main');
 if(!block||!buttons||!footer||!main)return;
 let frame=0;
 const update=()=>{
  frame=0;
  block.style.setProperty('--social-offset-r10','0px');
  const floor=Math.min(footer.getBoundingClientRect().top,main.getBoundingClientRect().bottom);
  const remaining=floor-buttons.getBoundingClientRect().bottom;
  const safe=floor-block.getBoundingClientRect().bottom-10;
  const offset=Math.max(0,Math.min(remaining*.5,safe));
  block.style.setProperty('--social-offset-r10',Math.floor(offset)+'px');
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
 if('ResizeObserver' in window){const observer=new ResizeObserver(schedule);[main,block,buttons,footer].forEach(e=>observer.observe(e));}
 addEventListener('resize',schedule,{passive:true});
 addEventListener('load',schedule,{once:true});
 document.fonts?.ready.then(schedule);
 schedule();
})();
