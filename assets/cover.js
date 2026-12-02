/* Existing files remain active until the five new compositions and hotspots are supplied. */
(() => {
 const image=document.getElementById('cover-image'), stage=document.getElementById('main');
 if(!image||!stage)return;
 const originals={
  'desktop-landscape':{file:'web.png',art:'web',ratio:1920/1080},
  'tablet-landscape':{file:'tablet.png',art:'tablet',ratio:1024/768},
  'tablet-portrait':{file:'movil.png',art:'movil',ratio:780/1688},
  'phone-landscape':{file:'web.png',art:'web',ratio:1920/1080},
  'phone-portrait':{file:'movil.png',art:'movil',ratio:780/1688}
 };
 function update(){
  const key=(document.documentElement.dataset.device||'desktop')+'-'+(innerWidth>=innerHeight?'landscape':'portrait');
  const item=originals[key]||originals['desktop-landscape'];
  if(stage.dataset.file===item.file)return;
  stage.dataset.file=item.file;stage.dataset.art=item.art;
  stage.style.setProperty('--ratio',item.ratio);
  image.src='img/compositions/legacy/'+item.file;
 }
 image.addEventListener('load',()=>{if(image.naturalWidth&&image.naturalHeight)stage.style.setProperty('--ratio',image.naturalWidth/image.naturalHeight);});
 window.addEventListener('ssr11-layout',update);
 update();
})();
