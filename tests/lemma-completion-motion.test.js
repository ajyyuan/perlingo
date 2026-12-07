import test from 'node:test';
import assert from 'node:assert/strict';
import {animateCompletion} from '../lemmas/completion-motion.js';
import {rewardTiming} from '../lemmas/reward-timing.js';
import {rewardCues} from '../lemmas/reward-sound.js';
test('completion impact and results have matching audio beats',()=>{
 for(const kind of ['batch','set','day'])for(const at of [rewardTiming.impact,rewardTiming.words,rewardTiming.score,rewardTiming.batch])assert.ok(rewardCues[kind].some(note=>note[1]===at));
 for(const at of [rewardTiming.pathImpact,rewardTiming.pathTrace,rewardTiming.pathNext])assert.ok(rewardCues.progress.some(note=>note[1]===at));
});
test('reduced motion leaves final result intact without allocating animations',()=>{
 let calls=0;const host={querySelector:()=>({querySelector(){calls++;},querySelectorAll(){calls++;}})};
 animateCompletion(host,{reducedMotion:true})();assert.equal(calls,0);
});
test('leaving completion cancels its animation and preserves the real score',async()=>{
 const animations=[];class Element{
  constructor(text=''){this.textContent=text;this.style={};this.children=[];}append(el){this.children.push(el);}setAttribute(){}replaceChildren(...children){this.children=children;}animate(frames,options){let resolve;const a={finished:new Promise(r=>resolve=r),cancelled:false,cancel(){this.cancelled=true;resolve();},frames,options};animations.push(a);return a;}
 }
 const strong=new Element('9/10'),stat=new Element();stat.querySelector=()=>strong;
 const mark=new Element(),body={querySelector:s=>s==='.completion-mark'?mark:null,querySelectorAll:s=>s==='.completion-stats>div'?[stat]:[]};
 const before=globalThis.document;globalThis.document={createElement:()=>new Element()};
 try{const stop=animateCompletion({querySelector:()=>body},{reducedMotion:false});assert.equal(strong.children[0].textContent,'9/10');assert.equal(strong.children[1].children[0].children.at(-1).textContent,'9/10');stop();await Promise.resolve();assert.ok(animations.every(a=>a.cancelled));assert.equal(strong.textContent,'9/10');}finally{globalThis.document=before;}
});
