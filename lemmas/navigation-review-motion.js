import {entryTiming} from './lesson-entry-timing.js';
export const dayTiming={exit:.48,slideDelay:.08,slide:.62,contentDelay:.24,contentStep:.07,content:.36};
// Shared reviewed ordinary returns and day browsing, never reward returns.
export function animateNavigationReview(stage,outgoing,incoming,{kind='home',direction=1,reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 const beat=kind==='day'?dayTiming:entryTiming,animations=[];
 const preference=matchMedia('(prefers-reduced-motion: reduce)');let finished=false;
 const onHidden=()=>{if(document.hidden)settle();},onReduced=e=>{if(e.matches)settle();};
 const settle=()=>{if(finished)return;finished=true;animations.forEach(a=>a.cancel());outgoing.hidden=true;incoming.hidden=false;incoming.inert=false;stage.classList.add('entry-settled');document.removeEventListener('visibilitychange',onHidden);preference.removeEventListener('change',onReduced);};
 incoming.hidden=false;incoming.inert=kind!=='day';outgoing.inert=true;
 if(reducedMotion||document.hidden){settle();return settle;}
 const sign=kind==='home'?-1:direction;
 const play=(el,frames,options)=>{if(el)animations.push(el.animate(frames,{fill:'both',...options}));};
 const outgoingScenes=kind==='day'?[...outgoing.querySelectorAll('.chapter-banner,.trail,.next-chapter')]:[outgoing];
 const incomingScenes=kind==='day'?[...incoming.querySelectorAll('.chapter-banner,.trail,.next-chapter')]:[incoming];
 if(kind==='day')outgoing.querySelectorAll('.journey-heading,.journey-return,.journey-side').forEach(el=>el.style.setProperty('visibility','hidden'));
 outgoingScenes.forEach(el=>play(el,[{transform:'none',opacity:1},{transform:`translateX(${-sign*110}%) scale(.94)`,opacity:kind==='day'?0:.25}],{duration:beat.exit*1000,easing:'cubic-bezier(.55,0,.8,.35)'}));
 incomingScenes.forEach(el=>play(el,[{transform:`translateX(${sign*105}%) scale(.96)`},{transform:`translateX(${-sign*12}px) scale(1.006)`,offset:.78},{transform:'none'}],{delay:beat.slideDelay*1000,duration:beat.slide*1000,easing:'cubic-bezier(.16,1,.3,1)'}));
 // Individual translate/scale preserve the trail nodes’ layout-centering transform.
 const parts=[incoming.querySelector('.chapter-banner'),...incoming.querySelectorAll('.trail-stop'),incoming.querySelector('.next-chapter')].filter(Boolean);
 parts.forEach((el,i)=>play(el,[{translate:'0 28px',scale:'.92',opacity:0},{translate:'0 -4px',scale:'1.02',opacity:1,offset:.78},{translate:'0 0',scale:'1',opacity:1}],{delay:(beat.contentDelay+i*beat.contentStep)*1000,duration:beat.content*1000,easing:'cubic-bezier(.16,1,.3,1)'}));
 document.addEventListener('visibilitychange',onHidden);preference.addEventListener('change',onReduced);
 Promise.allSettled(animations.map(a=>a.finished)).then(settle);return settle;
}
