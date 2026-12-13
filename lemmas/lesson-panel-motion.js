// Shared anchored detail motion; its parent retains layout positioning.
const active=new Set();
export function stopLessonPanels(){for(const finish of [...active])finish();}
export function animateLessonPanel(panel,opening,complete=()=>{}){
 if(!panel){complete();return;}
 panel.getAnimations().forEach(a=>a.cancel());panel.style.animation='none';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden){complete();return;}
 const direction=panel.closest('.opens-above')?-1:1;
 const frames=opening?[{opacity:0,translate:`0 ${-18*direction}px`,scale:'.82'},{opacity:1,translate:`0 ${5*direction}px`,scale:'1.025',offset:.78},{opacity:1,translate:'0 0',scale:'1'}]:[{opacity:1,translate:'0 0',scale:'1'},{opacity:0,translate:`0 ${-14*direction}px`,scale:'.86'}];
 const animation=panel.animate(frames,{duration:opening?540:220,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
 let done=false;const finish=()=>{if(done)return;done=true;active.delete(finish);animation.cancel();complete();};active.add(finish);
 animation.finished.then(finish,()=>{active.delete(finish);});
}
if(globalThis.document){
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLessonPanels();});
 globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stopLessonPanels();});
}
