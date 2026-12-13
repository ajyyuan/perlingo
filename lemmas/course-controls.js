import {mountControlMotion} from './control-motion.js';
import {createRewardSound} from './reward-sound.js';
// Scene navigation, feedback and pronunciation already own their audio.
export function controlOwnsTap(el){
 return !el.matches('[data-speak],[data-sentence-audio],[data-translation-toggle],[data-example-slot],[data-tense],[data-tense-step],[data-node],[data-set],[data-exam],[data-choice],#reward-sound')&&!el.closest('.shared-forms')&&!['forward','previous','continue','home','start-test','dictate','answer-sound','skip','current-lesson'].includes(el.dataset.action)&&!(el.form&&el.type==='submit');
}
export function bindCourseControls(root,{enabled=()=>true}={}){
 root.classList.add('course-controls');
 const sound=createRewardSound({enabled:()=>enabled()&&!document.hidden});
 const tap=()=>sound.play('select');
 const stop=mountControlMotion(root,{onSound:(_,el)=>{if(controlOwnsTap(el))tap();}});
 const disclosures=new Map();
 const sync=()=>{
  for(const [details,dispose] of disclosures)if(!details.isConnected){dispose();disclosures.delete(details);}
  root.querySelectorAll('details:not(.verb-accordion details)').forEach(details=>{
   if(disclosures.has(details)||details.closest('.verb-accordion'))return;
   const summary=details.querySelector(':scope > summary');if(!summary)return;
   const panel=document.createElement('div');panel.className='control-fold';
   [...details.childNodes].filter(n=>n!==summary).forEach(n=>panel.append(n));details.append(panel);details.classList.add('control-details');
   disclosures.set(details,mountControlMotion({querySelector:()=>details,addEventListener(){},removeEventListener(){}},{disclosure:true,controls:false,onSound:tap}));
  });
 };
 const observer=new MutationObserver(sync);observer.observe(root,{childList:true,subtree:true});sync();
 const hidden=()=>{if(document.hidden)sound.stop();};
 root.addEventListener('lesson-detail-tap',tap);document.addEventListener('visibilitychange',hidden);
 const dispose=()=>{observer.disconnect();stop();disclosures.forEach(f=>f());sound.stop();root.removeEventListener('lesson-detail-tap',tap);document.removeEventListener('visibilitychange',hidden);};
 window.addEventListener('pagehide',dispose,{once:true});return dispose;
}
