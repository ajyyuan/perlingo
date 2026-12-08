import {lessonTimeKey} from './stopwatch.js';
import {createCompletionFeedback} from './completion-feedback.js';
import {completionSummary,renderCompletion} from './completion-screen.js';
import {renderRoadmap} from './roadmap.js';
import {pathSnapshot,pathChange,animatePathProgress} from './path-progress.js';
import {createTest} from './assessment.js';
import {createFlow,transition} from './workflow.js';
import {restoreProgress} from './progress.js';
import {examIds} from './exam-state.js';
const deck=await fetch('./data/deck.json').then(r=>r.json()),host=document.querySelector('#app');
const sound=createCompletionFeedback({enabled:()=>document.querySelector('#sound')?.checked===true&&!document.hidden});
document.querySelector('#sound')?.addEventListener('change',()=>sound.stop());
window.addEventListener('pagehide',()=>sound.stop());
document.addEventListener('visibilitychange',()=>{if(document.hidden)sound.stop();});
let data,change,cleanup=()=>{},selected='batch';
const ids=set=>deck.slice(set*50,set*50+50).map(c=>c.id);
function show(celebrate=false){
 sound.stop();
 cleanup();document.body.dataset.view='study';data=restoreProgress(null,deck);
 const done=(kind,list)=>({...createTest(kind,list),done:true,index:list.length,firstCorrect:list.length-1});
 if(selected==='day'){
  for(let s=0;s<3;s++){data.flows[s]={...createFlow(),phase:'done',batch:4,test:done('choice',ids(s))};data.practiced[s]=50;}
  data.activeExam='day-0';data.exams['day-0']={day:0,type:'day',test:createTest('typed',examIds(deck,0))};
 }else data.flows[0]={...createFlow(),phase:selected==='set'?'test':'choice',batch:selected==='batch'?1:4,test:createTest(selected==='set'?'choice':'typed',selected==='batch'?ids(0).slice(10,20):selected==='ready'?ids(0).slice(40,50):ids(0))};
 const before=pathSnapshot(data);
 if(selected==='day')data.exams['day-0'].test=done('typed',examIds(deck,0));
 else{data.flows[0].phase=selected==='batch'?'complete':selected==='ready'?'set-ready':'done';data.flows[0].test=done(selected==='set'?'choice':'typed',data.flows[0].test.ids);}
 data.lessonTimes={[lessonTimeKey(data)]:selected==='day'?742000:222000};
 change=pathChange(before,data);
 host.innerHTML=renderCompletion(completionSummary(data),'<button class="primary" data-return>Continue →</button>');
 if(celebrate)sound.celebrate(host,selected==='ready'?'batch':selected,{reducedMotion:document.querySelector('#reduce').checked||matchMedia('(prefers-reduced-motion: reduce)').matches});
 document.querySelectorAll('[data-case]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.case===selected)));
}
function openCard(key){
 cleanup();host.innerHTML=renderRoadmap(data,{selectedNode:key});
 const anchor=host.querySelector('#lesson-detail'),node=host.querySelector(`[data-node="${key}"]`),trail=host.querySelector('.trail');
 if(!anchor)return;
 const r=node.getBoundingClientRect();if(r.top<16||r.bottom>innerHeight-16)node.scrollIntoView({block:'nearest'});
 const target=node.getBoundingClientRect(),bounds=trail.getBoundingClientRect(),height=anchor.getBoundingClientRect().height,width=anchor.getBoundingClientRect().width;
 const below=target.bottom+18,above=target.top-height-18,top=below+height<=innerHeight-16?below:above>=16?above:Math.max(16,innerHeight-height-16);
 anchor.style.top=`${top-bounds.top}px`;anchor.style.left=`${Math.max(width/2+16,Math.min(innerWidth-width/2-16,target.left+target.width/2))-bounds.left}px`;
 sound.play('select');
 anchor.querySelector('button.journey-continue').focus({preventScroll:true});
}
function path(animate){sound.stop();cleanup();if(animate&&change)sound.play('progress',{reducedMotion:document.querySelector('#reduce').checked||matchMedia('(prefers-reduced-motion: reduce)').matches});document.body.dataset.view='home';host.innerHTML=renderRoadmap(data);if(animate&&change)cleanup=animatePathProgress(host,change,{reducedMotion:document.querySelector('#reduce').checked||matchMedia('(prefers-reduced-motion: reduce)').matches,onComplete:()=>{if(!document.hidden&&change.nextKey)openCard(change.nextKey);}});}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.case){selected=b.dataset.case;show(true);return;}
 if(b.hasAttribute('data-restored')){if(!completionSummary(data))return;sound.stop();cleanup();data=restoreProgress(JSON.parse(JSON.stringify(data)),deck);document.body.dataset.view='study';host.innerHTML=renderCompletion(completionSummary(data),'<button class="primary" data-return>Continue →</button>');change=null;return;}
 if(b.hasAttribute('data-return')){path(true);return;}
 if(b.hasAttribute('data-ordinary')){path(false);return;}
 if(b.dataset.node){openCard(b.dataset.node);return;}
 if(b.hasAttribute('data-close-lesson')){path(false);return;}
 if(b.dataset.resumeSet!==undefined){const set=Number(b.dataset.resumeSet),f=data.flows[set];data.flows[set]=transition(f,f.phase==='complete'?'forward':'start-test',ids(set));}
 if(b.dataset.set!==undefined||b.dataset.resumeSet!==undefined||b.dataset.exam){cleanup();sound.stop();host.innerHTML='<section class="concept stage"><div class="concept-body"><p>Sample lesson opened after your click. No course progress saved.</p><button class="primary" data-case="'+selected+'">Replay sample</button></div></section>';}
});
show();
