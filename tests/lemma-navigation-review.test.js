import test from 'node:test';
import assert from 'node:assert/strict';
import {animateNavigationReview} from '../lemmas/navigation-review-motion.js';
function fixture(){
 const animations=[],listeners=new Map();
 globalThis.document={hidden:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};
 globalThis.matchMedia=()=>({matches:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)});
 const el=()=>({hidden:false,inert:false,animate(frames,options){let resolve;const a={frames,options,finished:new Promise(r=>resolve=r),cancel(){a.cancelled=true;resolve();},resolve:()=>resolve()};animations.push(a);return a;}});
 const outgoing=el(),incoming=el();outgoing.querySelector=()=>null;outgoing.querySelectorAll=()=>[el(),el(),el()];incoming.querySelector=()=>el();incoming.querySelectorAll=()=>[el(),el(),el()];
 const stage={classList:{add(v){stage.state=v;}}};return {outgoing,incoming,stage,animations,listeners};
}
test('return and backward day browsing reverse the slide direction',()=>{
 for(const [kind,direction,sign] of [['home',1,-1],['day',1,1],['day',-1,-1]]){
  const f=fixture(),stop=animateNavigationReview(f.stage,f.outgoing,f.incoming,{kind,direction});
  assert.match(f.animations[kind==='day'?3:1].frames[0].transform,new RegExp(`translateX\\(${sign*105}%\\)`));stop();
  assert.equal(f.incoming.inert,false);assert.equal(f.outgoing.hidden,true);assert.equal(f.listeners.size,0);
 }
});
test('reduced motion and hidden pages settle without animation',()=>{
 for(const reducedMotion of [true,false]){const f=fixture();document.hidden=!reducedMotion;animateNavigationReview(f.stage,f.outgoing,f.incoming,{reducedMotion});assert.equal(f.animations.length,0);assert.equal(f.outgoing.hidden,true);assert.equal(f.incoming.inert,false);}
});
test('natural completion and preference interruption release all listeners',async()=>{
 const f=fixture();animateNavigationReview(f.stage,f.outgoing,f.incoming);f.animations.forEach(a=>a.resolve());await new Promise(r=>setImmediate(r));assert.equal(f.listeners.size,0);assert.equal(f.stage.state,'entry-settled');
 const g=fixture();animateNavigationReview(g.stage,g.outgoing,g.incoming);g.listeners.get('change')({matches:true});assert.equal(g.listeners.size,0);assert.ok(g.animations.every(a=>a.cancelled));
});
test('content motion preserves roadmap layout transforms through settlement',()=>{
 const f=fixture(),stop=animateNavigationReview(f.stage,f.outgoing,f.incoming);
 for(const animation of f.animations.slice(2)){
  assert.equal(animation.options.fill,'both');
  assert.ok(animation.frames.every(frame=>!Object.hasOwn(frame,'transform')),'must not replace node centering');
  assert.equal(animation.frames.at(-1).translate,'0 0');
  assert.equal(animation.frames.at(-1).scale,'1');
 }
 stop();
});
