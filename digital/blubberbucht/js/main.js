'use strict';
(async()=>{
  resize();
  try{await Promise.race([document.fonts.load('600 30px Fredoka','Aäß'),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  Snd.load();Save.init();
  const boot=document.getElementById('boot');if(boot)boot.remove();
  G.scene=Title;Title.enter();requestAnimationFrame(t=>{last=t;loop(t)});
})();
