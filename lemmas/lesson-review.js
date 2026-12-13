import {mountStudyCard} from './study-card.js';
import {createLessonReviewMotion} from './lesson-review-motion.js';
// Actual study-card rendering, isolated sample answers and no course progress writes.
export function mountLessonReview(host,id,bank,{voice,replay=false,onMotion=()=>{}}={}){
 const motion=createLessonReviewMotion(),cards=[];let timer,index=0,answered=false;
 const wholeCard=['word','word-layout','question'].includes(id);
 const isCard=['word','word-layout','translation'].includes(id);
 host.innerHTML='<div class="lesson-review"><div class="study-head"><span>Day 1 · Batch 1</span><span data-count>1 / 10</span></div><div class="lesson-review-stage"></div><div class="lesson-review-controls"></div></div>';
 const stage=host.querySelector('.lesson-review-stage');let controls=host.querySelector('.lesson-review-controls'),observer;
 if(wholeCard){host.querySelector('.lesson-review').classList.add('whole-card');host.querySelector('.study-head').remove();controls.remove();}
 if(id==='example')stage.insertAdjacentHTML('beforebegin','<div class="word-overview"><h1>casa</h1><p class="meaning-main">house; home</p></div>');
 const names=id==='word-layout'?['casa','con']:['casa','libro'];
 const panel=()=>{const el=document.createElement('div');el.className='lesson-review-panel';return el;};
 function content(){
  const el=panel();
  if(isCard){
   const note=bank.notes.find(n=>n.word===(id==='translation'?'casa':names[index]));
   cards.push(mountStudyCard(el,note,bank.concepts,{voice,speak:()=>{},heading:'',index,reference:true}));
  }else if(id==='example'){
   el.innerHTML=`<section class="course-study"><section class="lesson-uses"><h2>Uses</h2><div class="use-example"><p>${index?'Voy a casa.':'Tengo una casa.'}</p><p class="use-translation">${index?'I am going home.':'I have a house.'}</p></div></section></section>`;
  }else if(id==='stage'){
   el.innerHTML=index?'<section class="concept stage"><div class="concept-body"><p class="eyebrow">RECALL · 10 WORDS</p><h1>Test your recall.</h1><p>Type the Spanish word from its meaning.</p><button class="primary" data-start>Start recall →</button></div></section>':'<section class="concept stage"><div class="concept-body"><p class="eyebrow">LEARNING · COMPLETE</p><h1>Ten words explored.</h1><p>Ready to recall them?</p></div></section>';
  }else{
   el.innerHTML=`<section class="quiz typed"><h1>${index?'book':'house'}</h1><p class="test-cue">Type the Spanish word</p><div class="answer-line"><input class="typed-answer" aria-label="Sample answer" ${(id==='correct'||id==='incorrect')?'readonly':''} value="${id==='correct'?'casa':id==='incorrect'?'caso':''}" placeholder="Type in Spanish…"></div><div data-result></div></section>`;
  }
  if(wholeCard){el.insertAdjacentHTML('afterbegin',`<div class="study-head"><span>Day 1 · Batch 1</span><span>${index+1} / 10</span></div>`);el.insertAdjacentHTML('beforeend','<div class="lesson-review-controls"></div>');}
  return el;
 }
 function drawControls(){
  if(wholeCard)controls=stage.lastElementChild.querySelector('.lesson-review-controls');
  if(id==='translation'){controls.innerHTML='';return;}
  if(id==='correct'||id==='incorrect'){controls.innerHTML=`<button class="primary" data-check>${id==='correct'?'Check sample answer':'Reveal correction'}</button>`;controls.querySelector('button').onclick=check;return;}
  controls.innerHTML=id==='stage'?'<button class="primary" data-next>Continue →</button>':`<button class="plain" data-prev ${index===0?'disabled':''}>← Previous ${id==='example'?'example':id==='question'?'question':'word'}</button><button class="primary" data-next ${index===1?'disabled':''}>${id==='question'?'Next question':id==='example'?'Next example':'Next word'} →</button>`;
  controls.querySelector('[data-prev]')?.addEventListener('click',()=>move(-1));controls.querySelector('[data-next]').onclick=()=>move(1);
 }
 function move(direction){
  motion.stop();if(id==='stage'&&index===1)return;
  cards.splice(0).forEach(card=>card.destroy());
  const outgoing=stage.lastElementChild;index=Math.max(0,Math.min(1,index+direction));const incoming=content();stage.append(incoming);
  if(!wholeCard)host.querySelector('[data-count]').textContent=id==='stage'?'10 words':id==='example'?'1 / 10':(index+1)+' / 10';drawControls();
  if(id==='correct'||id==='incorrect')controls.innerHTML='';
  if(id==='stage'){controls.innerHTML='';incoming.querySelector('[data-start]').onclick=()=>{index=0;host.querySelector('[data-count]').textContent='1 / 10';const next=panel();next.innerHTML='<section class="quiz typed"><h1>house</h1><p class="test-cue">Type the Spanish word</p><input class="typed-answer" aria-label="Sample answer" placeholder="Type in Spanish…"></section>';motion.stop();const old=stage.lastElementChild;stage.append(next);onMotion('test-start',1);motion.transition(stage,old,next,{kind:'test-start'});};}
  onMotion(['correct','incorrect'].includes(id)?'question':id,direction);motion.transition(stage,outgoing,incoming,{kind:id,direction});
 }
 function check(){
  if(answered)return;answered=true;const correct=id==='correct',root=stage.lastElementChild;
  root.querySelector('input').readOnly=true;
  root.querySelector('.answer-line').classList.add(correct?'sample-correct':'sample-correction');
  root.querySelector('[data-result]').innerHTML=`<div class="test-feedback" role="status"><p class="feedback-title">${correct?'Correct':'The headword for this card is:'}</p><p class="expected">casa</p>${correct?'':'<p class="hint">Try this word again after the pass.</p>'}</div><div class="continue-row"><button class="primary">Continue →</button></div>`;
  controls.innerHTML='';root.querySelector('.continue-row button').onclick=()=>move(1);onMotion(id,1);motion.feedback(root,correct);
 }
 stage.append(content());drawControls();if(id==='stage')host.querySelector('[data-count]').textContent='10 / 10';
 if(id==='translation'){
  const toggle=stage.querySelector('.translation-toggle');
  if(toggle.getAttribute('aria-expanded')==='false')toggle.click();
  observer=new MutationObserver(()=>onMotion('translation',toggle.getAttribute('aria-expanded')==='true'?1:-1));observer.observe(toggle,{attributes:true,attributeFilter:['aria-expanded']});
 }
 if(replay)timer=setTimeout(()=>{if(id==='translation')stage.querySelector('.translation-toggle')?.click();else if(id==='correct'||id==='incorrect')check();else move(1);},450);
 return ()=>{clearTimeout(timer);observer?.disconnect();motion.destroy();cards.forEach(card=>card.destroy());};
}
