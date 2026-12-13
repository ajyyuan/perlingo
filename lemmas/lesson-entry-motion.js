import {entryTiming as beat} from './lesson-entry-timing.js';
// Shared reviewed scene change; no course state mutation.
export function animateLessonEntry(stage,outgoing,incoming,{reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 const animations=[];
 let finished=false;
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const onHidden=()=>{if(document.hidden)settle();},onReduced=e=>{if(e.matches)settle();};
 const settle=()=>{if(finished)return;finished=true;for(const a of animations)a.cancel();outgoing.hidden=true;incoming.hidden=false;incoming.inert=false;stage.classList.add('entry-settled');document.removeEventListener('visibilitychange',onHidden);preference.removeEventListener('change',onReduced);};
 incoming.hidden=false;incoming.inert=true;outgoing.inert=true;
 if(reducedMotion||document.hidden){settle();return settle;}
 const play=(el,frames,options)=>{if(!el)return;const animation=el.animate(frames,{fill:'both',...options});animations.push(animation);return animation;};
 play(outgoing,[{transform:'translateX(0) scale(1)',opacity:1},{transform:'translateX(-25%) scale(.94)',opacity:1,offset:.45},{transform:'translateX(-110%) scale(.9)',opacity:0}],{duration:beat.exit*1000,easing:'cubic-bezier(.55,0,.8,.35)'});
 play(incoming,[{transform:'translateX(105%) scale(.94)'},{transform:'translateX(-12px) scale(1.008)',offset:.78},{transform:'translateX(0) scale(1)'}],{delay:beat.slideDelay*1000,duration:beat.slide*1000,easing:'cubic-bezier(.16,1,.3,1)'});
 const parts=[incoming.querySelector('.study-head'),incoming.querySelector('.word-overview'),incoming.querySelector('.lesson-uses'),incoming.querySelector('.lesson-forms'),incoming.querySelector('.lesson-footer')].filter(Boolean);
 parts.forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(38px) scale(.96)'},{opacity:1,transform:'translateY(-4px) scale(1.01)',offset:.78},{opacity:1,transform:'none'}],{delay:(beat.contentDelay+i*beat.contentStep)*1000,duration:beat.content*1000,easing:'cubic-bezier(.16,1,.3,1)'}));
 Promise.allSettled(animations.map(a=>a.finished)).then(settle);
 document.addEventListener('visibilitychange',onHidden);preference.addEventListener('change',onReduced);
 return ()=>{settle();document.removeEventListener('visibilitychange',onHidden);preference.removeEventListener('change',onReduced);};
}
