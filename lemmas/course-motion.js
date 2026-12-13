import {viewSnapshot} from './ui-motion.js';
import {animateLessonEntry} from './lesson-entry-motion.js';
import {animateNavigationReview,dayTiming} from './navigation-review-motion.js';
import {createLessonReviewMotion} from './lesson-review-motion.js';
import {lessonReviewTiming} from './lesson-review-timing.js';
import {createLessonEntrySound} from './lesson-entry-sound.js';
export function courseTransition(before,after,{rewardPath=false}={}){
 if(!before||rewardPath||before.reward||after.reward)return null;
 if(!before.home&&!before.quiz&&!before.word&&!before.stage)return null;
 if(before.home&&!after.home)return 'enter';
 if(!before.home&&after.home)return 'home';
 if(before.home&&after.home)return before.day!==after.day?'day':null;
 if(before.stage&&after.quiz)return 'test-start';
 if(after.feedback!==before.feedback&&after.feedback)return after.correct?'correct':'incorrect';
 if(before.word&&after.word&&before.word!==after.word)return 'word';
 if(before.prompt!==after.prompt&&before.quiz&&after.quiz)return 'question';
 if(before.kind!==after.kind||before.stage!==after.stage)return 'stage';
 return null;
}
export function courseSnapshot(root){return {...viewSnapshot(root),home:!!root.querySelector('.journey'),quiz:!!root.querySelector('.quiz'),reward:!!root.querySelector('.completion-screen'),correct:!!root.querySelector('.test-feedback.is-correct')};}
export function createCourseMotion(root,{enabled=()=>true}={}){
 const lesson=createLessonReviewMotion(),sound=createLessonEntrySound({enabled:()=>enabled()&&!document.hidden});
 let active=()=>{},serial=0;
 const stop=()=>{serial++;active();active=()=>{};lesson.stop();sound.stop();};
 function capture(){stop();const el=root.firstElementChild;return {state:courseSnapshot(root),element:el?.cloneNode(true),bounds:el?.getBoundingClientRect()};}
 function play(before,options={}){
  const kind=courseTransition(before.state,courseSnapshot(root),options);if(!kind)return Promise.resolve();
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(kind==='correct'||kind==='incorrect'){lesson.feedback(root,kind==='correct');return Promise.resolve();}
  if(reducedMotion||document.hidden)return Promise.resolve();
  const incoming=root.firstElementChild,outgoing=before.element;if(!incoming||!outgoing)return Promise.resolve();
  const id=serial;outgoing.inert=true;outgoing.setAttribute('aria-hidden','true');outgoing.removeAttribute('id');outgoing.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  // The destination keeps its normal layout throughout. The old view lives outside
  // the shell so it cannot change ancestor :has() rules, sizing or app queries.
  const bounds=before.bounds,layer=document.createElement('div');layer.className='course-departure';layer.inert=true;layer.setAttribute('aria-hidden','true');
  Object.assign(layer.style,{left:bounds.left+'px',top:bounds.top+'px',width:bounds.width+'px',height:bounds.height+'px'});
  Object.assign(outgoing.style,{width:bounds.width+'px',height:bounds.height+'px',maxWidth:'none',margin:'0',boxSizing:'border-box'});
  outgoing.classList.add('course-outgoing');layer.append(outgoing);document.body.append(layer);
  const direction=options.direction||1;
  let cancel=()=>{},done=false;
  const finish=()=>{if(done)return;done=true;cancel();layer.remove();incoming.inert=false;root.classList.remove('entry-settled');};active=finish;
  if(kind==='enter')cancel=animateLessonEntry(root,outgoing,incoming,{reducedMotion});
  else if(kind==='home'||kind==='day')cancel=animateNavigationReview(root,outgoing,incoming,{kind,direction,reducedMotion});
  else {lesson.transition(root,outgoing,incoming,{kind,direction,resizeStage:false});cancel=()=>lesson.stop();}
  sound.play({option:['enter','test-start'].includes(kind)?'felt':['home','day'].includes(kind)?'felt-swoosh':'light-swoosh',direction:kind==='home'?-1:direction,...(kind==='day'?{timing:dayTiming}:['word','question','stage','test-start'].includes(kind)?{timing:lessonReviewTiming(kind)}:{})});
  const animations=[...root.getAnimations({subtree:true}),...layer.getAnimations({subtree:true})].filter(a=>a.effect?.getTiming().iterations!==Infinity);
  return Promise.allSettled(animations.map(a=>a.finished)).then(()=>{if(id===serial)finish();});
 }
 const hidden=()=>{if(document.hidden)stop();},reduced=e=>{if(e.matches)stop();};
 window.addEventListener('pagehide',stop);window.addEventListener('resize',stop);
 document.addEventListener('visibilitychange',hidden);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',reduced);
 return {capture,play,stop,stopSound:()=>sound.stop()};
}
