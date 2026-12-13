import {lessonReviewTiming} from './lesson-review-timing.js';
// Shared reviewed lesson choreography for the course and isolated review fixtures.
export function createLessonReviewMotion(){
 let active=()=>{};
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 function stop(){active();}
 const hidden=()=>{if(document.hidden)stop();},reduce=e=>{if(e.matches)stop();};
 document.addEventListener('visibilitychange',hidden);preference.addEventListener('change',reduce);
 function transition(stage,outgoing,incoming,{kind='word',direction=1,resizeStage=true}={}){
  stop();const beat=lessonReviewTiming(kind),animations=[];let done=false;
  const settle=()=>{if(done)return;done=true;animations.forEach(a=>a.cancel());outgoing.remove();incoming.inert=false;if(resizeStage)stage.style.height='';};active=settle;
  outgoing.inert=true;incoming.inert=true;
  if(preference.matches||document.hidden){settle();return;}
  const play=(el,frames,options)=>{if(el)animations.push(el.animate(frames,{fill:'both',...options}));};
  if(resizeStage){
  const height=outgoing.getBoundingClientRect().height,target=incoming.getBoundingClientRect().height;
  stage.style.height=height+'px';
  play(stage,[{height:height+'px'},{height:target+'px'}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});
  }
  const vertical=kind==='stage'||kind==='test-start'||kind==='example',distance=kind==='example'?42:['stage','test-start'].includes(kind)?110:110*direction;
  play(outgoing,[{translate:'0 0',opacity:1},{translate:vertical?`0 ${-distance}px`:`${-distance}% 0`,opacity:0}],{duration:beat.exit*1000,easing:'cubic-bezier(.5,0,.8,.4)'});
  const start=vertical?`0 ${distance}px`:`${distance}% 0`,overshoot=vertical?'0 -6px':`${-direction*9}px 0`;
  play(incoming,[{translate:start,opacity:0,scale:'.97'},{translate:overshoot,opacity:1,scale:'1.008',offset:.8},{translate:'0 0',opacity:1,scale:'1'}],{delay:beat.slideDelay*1000,duration:beat.slide*1000,easing:'cubic-bezier(.16,1,.3,1)'});
  Promise.allSettled(animations.map(a=>a.finished)).then(settle);
 }
 function feedback(root,correct){
  stop();const animations=[];let done=false;
  active=()=>{if(done)return;done=true;animations.forEach(a=>a.cancel());};
  if(preference.matches||document.hidden)return;
  const play=(el,frames,options)=>{if(el)animations.push(el.animate(frames,{fill:'both',...options}));};
  play(root.querySelector('.answer-line'),correct?[{scale:'1'},{scale:'1.035',offset:.45},{scale:'1'}]:[{translate:'0 0'},{translate:'-9px 0'},{translate:'7px 0'},{translate:'-4px 0'},{translate:'0 0'}],{duration:correct?360:320,easing:'ease-in-out'});
  play(root.querySelector('.test-feedback'),[{translate:'0 30px',opacity:0,scale:'.94'},{translate:'0 -4px',opacity:1,scale:'1.01',offset:.8},{translate:'0 0',opacity:1,scale:'1'}],{delay:100,duration:520,easing:'cubic-bezier(.16,1,.3,1)'});
  play(root.querySelector('.continue-row'),[{translate:'0 20px',opacity:0},{translate:'0 0',opacity:1}],{delay:300,duration:360,easing:'cubic-bezier(.16,1,.3,1)'});
  const finish=active;Promise.allSettled(animations.map(a=>a.finished)).then(finish);
 }
 return {transition,feedback,stop,destroy(){stop();document.removeEventListener('visibilitychange',hidden);preference.removeEventListener('change',reduce);}};
}
