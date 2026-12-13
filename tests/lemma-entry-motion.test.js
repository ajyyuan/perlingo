import test from 'node:test';
import assert from 'node:assert/strict';
import {animateLessonEntry} from '../lemmas/lesson-entry-motion.js';
function fixture(){
 const animations=[],listeners=new Map();
 globalThis.document={hidden:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};
 globalThis.matchMedia=()=>({matches:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)});
 const element=()=>({hidden:false,inert:false,animate(frames,options){let resolve;const a={frames,options,finished:new Promise(r=>resolve=r),cancel(){a.cancelled=true;resolve();}};animations.push(a);return a;}});
 const outgoing=element(),incoming=element();incoming.querySelector=()=>element();
 const stage={classList:{add(v){stage.state=v;}}};return {stage,outgoing,incoming,animations,listeners};
}
test('reduced motion settles immediately without animating',()=>{
 const f=fixture();animateLessonEntry(f.stage,f.outgoing,f.incoming,{reducedMotion:true});assert.equal(f.animations.length,0);assert.equal(f.outgoing.hidden,true);assert.equal(f.incoming.inert,false);
});
test('cancellation settles both scenes and removes event listeners',()=>{
 const f=fixture();const stop=animateLessonEntry(f.stage,f.outgoing,f.incoming,{reducedMotion:false});assert.equal(f.incoming.inert,true);assert.ok(f.animations.length>2);stop();stop();assert.equal(f.outgoing.hidden,true);assert.equal(f.incoming.inert,false);assert.equal(f.listeners.size,0);assert.ok(f.animations.every(a=>a.cancelled));
});
test('hiding the page settles an active transition',()=>{
 const f=fixture();const stop=animateLessonEntry(f.stage,f.outgoing,f.incoming,{reducedMotion:false});document.hidden=true;f.listeners.get('visibilitychange')();assert.equal(f.outgoing.hidden,true);assert.equal(f.stage.state,'entry-settled');stop();
});
