import test from 'node:test';
import assert from 'node:assert/strict';
import {createLessonReviewMotion} from '../lemmas/lesson-review-motion.js';
function fixture(reduced=false){
 const listeners=new Map(),animations=[];
 globalThis.document={hidden:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};
 globalThis.matchMedia=()=>({matches:reduced,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)});
 const element=()=>({style:{},inert:false,removed:false,remove(){this.removed=true;},getBoundingClientRect:()=>({height:320}),animate(frames,options){let resolve;const a={frames,options,finished:new Promise(r=>resolve=r),cancel(){this.cancelled=true;resolve();}};animations.push(a);return a;}});
 const stage=element(),outgoing=element(),incoming=element();return {stage,outgoing,incoming,listeners,animations};
}
test('lesson transition preserves layout transforms and safely cancels to destination',()=>{
 const f=fixture(),m=createLessonReviewMotion();m.transition(f.stage,f.outgoing,f.incoming,{direction:-1});
 assert.equal(f.incoming.inert,true);assert.equal(f.animations[2].frames[0].translate,'-110% 0');
 assert.ok(f.animations.every(a=>a.frames.every(frame=>!Object.hasOwn(frame,'transform'))));
 m.stop();assert.equal(f.outgoing.removed,true);assert.equal(f.incoming.inert,false);assert.equal(f.stage.style.height,'');m.destroy();assert.equal(f.listeners.size,0);
});
test('reduced motion settles immediately and hidden pages cancel active motion',()=>{
 const f=fixture(true),m=createLessonReviewMotion();m.transition(f.stage,f.outgoing,f.incoming);assert.equal(f.animations.length,0);assert.equal(f.outgoing.removed,true);m.destroy();
 const g=fixture(),n=createLessonReviewMotion();n.transition(g.stage,g.outgoing,g.incoming);document.hidden=true;g.listeners.get('visibilitychange')();assert.equal(g.incoming.inert,false);assert.ok(g.animations.every(a=>a.cancelled));n.destroy();
});
test('feedback cancellation removes every staged effect',()=>{
 const f=fixture(),m=createLessonReviewMotion(),root={querySelector:()=>f.incoming};m.feedback(root,false);assert.equal(f.animations.length,3);m.destroy();assert.ok(f.animations.every(a=>a.cancelled));assert.equal(f.listeners.size,0);
});
test('course transitions preserve normal stage sizing during travel and cancellation',()=>{
 const f=fixture(),m=createLessonReviewMotion();f.stage.style.height='auto';
 m.transition(f.stage,f.outgoing,f.incoming,{resizeStage:false});
 assert.equal(f.stage.style.height,'auto');
 assert.ok(f.animations.every(a=>a.frames.every(frame=>!Object.hasOwn(frame,'height'))));
 m.stop();assert.equal(f.stage.style.height,'auto');assert.equal(f.incoming.inert,false);assert.equal(f.outgoing.removed,true);m.destroy();
});

test('batch test begins with a vertical whole-card entrance and settles on cancellation',()=>{
 const f=fixture(),m=createLessonReviewMotion();m.transition(f.stage,f.outgoing,f.incoming,{kind:'test-start',resizeStage:false});
 assert.equal(f.animations.length,2);assert.equal(f.animations[1].frames[0].translate,'0 110px');
 m.destroy();assert.equal(f.incoming.inert,false);assert.equal(f.outgoing.removed,true);
});
