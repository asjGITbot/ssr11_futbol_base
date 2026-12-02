/* Activate exact user-supplied icons only when their manifest confirms upload. */
(async()=>{
 try{
  const response=await fetch('img/masters/social/icons.json',{cache:'no-cache'});
  if(!response.ok)return;
  const {files}=await response.json();
  for(const a of document.querySelectorAll('[data-social]')){
   const name=a.dataset.social+'.webp';
   if(!Array.isArray(files)||!files.includes(name))continue;
   const im=new Image();im.alt='';im.decoding='async';
   im.onload=()=>a.querySelector('.social-mark').replaceChildren(im);
   im.src='img/masters/social/'+name;
  }
 }catch(e){console.warn('SSR11 social assets:',e);}
})();
