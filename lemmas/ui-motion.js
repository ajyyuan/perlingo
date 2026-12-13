// Animate meaningful content changes, not timer ticks or selection-only rerenders.
const easing='cubic-bezier(.22,1,.36,1)';
const running=new Set();
const reduced=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export function reveal(element,{distance=7,duration=260}={}){
 if(!element?.animate||reduced()||globalThis.document?.hidden)return;
 const animation=element.animate([{opacity:0,transform:`translateY(${distance}px)`},{opacity:1,transform:'translateY(0)'}],{duration,easing});
 running.add(animation);
 animation.finished.then(()=>running.delete(animation),()=>running.delete(animation));
 return animation;
}
export function stopUIMotion(){for(const animation of running)animation.cancel();running.clear();}
export function viewSnapshot(root){
 const text=selector=>root.querySelector(selector)?.textContent.trim()||'';
 return {kind:root.firstElementChild?.className||'',day:text('.chapter-banner'),word:text('.word-overview h1'),prompt:text('.quiz h1')+'|'+text('.quiz .counter'),feedback:text('.feedback-title'),stage:text('.concept-body h1')};
}
export function animateView(root,before,{rewardPath=false}={}){
 if(rewardPath)return;
 const after=viewSnapshot(root);
 if(after.kind!==before.kind){
  // Reward screens have their own sound-synchronized choreography.
  if(!root.querySelector('.completion-screen'))reveal(root.firstElementChild,{distance:8,duration:300});
 }else if(after.day!==before.day){
  reveal(root.querySelector('.journey-main'),{distance:5});
 }else if(after.word!==before.word){
  reveal(root.querySelector('.lesson-columns'));
 }else if(after.prompt!==before.prompt||after.stage!==before.stage){
  for(const el of root.querySelectorAll('.quiz > :not(.study-head):not(.test-footer), .concept-body'))reveal(el);
 }else if(after.feedback!==before.feedback){
  reveal(root.querySelector('.test-feedback'),{distance:5});
  reveal(root.querySelector('.continue-row'),{distance:3});
 }
}
if(globalThis.document){
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopUIMotion();});
 globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stopUIMotion();});
}

// Let ephemeral native dialogs finish their CSS exit before disposal.
export function removeAfterExit(dialog,cleanup=()=>{}){
 const remove=()=>{if(!dialog.open){cleanup();dialog.remove();}};
 if(reduced()||globalThis.document?.hidden){remove();return;}
 requestAnimationFrame(()=>{
  const animations=dialog.getAnimations();
  if(!animations.length){remove();return;}
  Promise.allSettled(animations.map(animation=>animation.finished)).then(remove);
 });
}
