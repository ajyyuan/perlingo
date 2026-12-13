import {renderRoadmap} from './roadmap.js';
// Review-only anchored panel choreography. The path itself never moves.
export function mountLessonDetailReview(host,data,{replay=false,onOpen=()=>{}}={}){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 let selected=null,animations=[],settle=()=>{};
 const stop=()=>{settle();animations.forEach(a=>a.cancel());animations=[];settle=()=>{};};
 const draw=()=>{host.innerHTML=renderRoadmap(data,{selectedNode:selected});};
 function animate(panel,opening,done=()=>{}){
  if(preference.matches||document.hidden){done();return;}
  const frames=opening?[{opacity:0,translate:'0 -18px',scale:'.82'},{opacity:1,translate:'0 5px',scale:'1.025',offset:.78},{opacity:1,translate:'0 0',scale:'1'}]:[{opacity:1,translate:'0 0',scale:'1'},{opacity:0,translate:'0 -14px',scale:'.86'}];
  const a=panel.animate(frames,{duration:opening?540:220,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});animations.push(a);
  let finished=false;const finish=()=>{if(finished)return;finished=true;a.cancel();done();};settle=finish;a.finished.then(finish,()=>{});
 }
 function close(){
  stop();const node=selected,panel=host.querySelector('.lesson-popover');if(!panel)return;
  animate(panel,false,()=>{selected=null;draw();host.querySelector(`[data-node="${node}"]`)?.focus({preventScroll:true});});
 }
 function open(node){
  stop();if(selected===node){close();return;}selected=node;draw();
  const panel=host.querySelector('.lesson-popover');panel.style.animation='none';onOpen();animate(panel,true);
 }
 const click=e=>{const node=e.target.closest('[data-node]');if(node)open(node.dataset.node);else if(e.target.closest('[data-close-lesson]'))close();};
 const key=e=>{if(e.key==='Escape'&&selected){e.preventDefault();close();}};
 const hidden=()=>{if(document.hidden)stop();},reduce=e=>{if(e.matches)stop();};
 draw();host.addEventListener('click',click);document.addEventListener('keydown',key);document.addEventListener('visibilitychange',hidden);preference.addEventListener('change',reduce);
 if(replay)open('set-0');
 return ()=>{stop();host.removeEventListener('click',click);document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',hidden);preference.removeEventListener('change',reduce);};
}
