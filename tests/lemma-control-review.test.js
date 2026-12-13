import test from 'node:test';
import assert from 'node:assert/strict';
import {mountControlReview} from '../lemmas/control-review.js';
function fixture(){
 const listeners=new Map(),events=new Map(),animations=[];let sounds=0;
 globalThis.document={hidden:false,addEventListener:(k,f)=>events.set(k,f),removeEventListener:k=>events.delete(k)};
 const preference={matches:false,addEventListener:(k,f)=>events.set(k,f),removeEventListener:k=>events.delete(k)};globalThis.matchMedia=()=>preference;
 const panel={scrollHeight:100,getBoundingClientRect:()=>({height:40}),animate(){let resolve,reject;const a={finished:new Promise((r,j)=>{resolve=r;reject=j;}),finish:()=>resolve(),cancel(){a.cancelled=true;reject(Error('cancelled'));}};animations.push(a);return a;}};
 const summary={addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};
 const details={open:false,querySelector:s=>s==='summary'?summary:panel};
 const root={addEventListener(){},removeEventListener(){},querySelector:()=>details};
 const stop=mountControlReview(root,{disclosure:true,onSound:()=>sounds++});
 return {details,preference,animations,events,stop,click:()=>listeners.get('click')({preventDefault(){}}),sounds:()=>sounds};
}
test('rapid disclosure reversal cancels stale motion and settles to the latest choice',async()=>{
 const f=fixture();f.click();f.click();assert.equal(f.animations[0].cancelled,true);f.animations[1].finish();await Promise.resolve();assert.equal(f.details.open,false);assert.equal(f.sounds(),2);f.stop();assert.equal(f.events.size,0);
});
test('reduced motion and hidden page settle the disclosure without lingering animation',()=>{
 const f=fixture();f.preference.matches=true;f.click();assert.equal(f.details.open,true);assert.equal(f.animations.length,0);f.preference.matches=false;f.click();document.hidden=true;f.events.get('visibilitychange')();assert.equal(f.details.open,false);assert.ok(f.animations.every(a=>a.cancelled));f.stop();
});
