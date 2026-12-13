import test from 'node:test';
import assert from 'node:assert/strict';
import {animateView,reveal,stopUIMotion,viewSnapshot} from '../lemmas/ui-motion.js';
const empty={kind:'quiz typed',day:'',word:'',prompt:'before|1',feedback:'',stage:''};
function fixture({kind='quiz typed',text={},completion=false}={}){
 const calls=[];
 const element={animate(frames,options){const a={finished:Promise.resolve(),cancel(){calls.push('cancel');}};calls.push({frames,options});return a;}};
 return {calls,element,root:{firstElementChild:{className:kind,...element},querySelector(selector){if(selector==='.completion-screen')return completion?element:null;return selector in text?{textContent:text[selector]}:element;},querySelectorAll(){return [element];}}};
}
test('reduced motion and hidden pages skip reveals; cancellation settles active motion',()=>{
 const f=fixture();globalThis.matchMedia=()=>({matches:true});reveal(f.element);assert.equal(f.calls.length,0);
 globalThis.matchMedia=()=>({matches:false});globalThis.document={hidden:true};reveal(f.element);assert.equal(f.calls.length,0);
 globalThis.document.hidden=false;reveal(f.element);stopUIMotion();assert.equal(f.calls.at(-1),'cancel');delete globalThis.document;delete globalThis.matchMedia;
});
test('selection-only rerenders stay still and reward paths own their motion',()=>{
 const f=fixture({text:{'.chapter-banner':'Day 1','.word-overview h1':'','.quiz h1':'','.quiz .counter':'','.feedback-title':'','.concept-body h1':''}});
 const before=viewSnapshot(f.root);animateView(f.root,before);assert.equal(f.calls.length,0);
 animateView(f.root,empty,{rewardPath:true});assert.equal(f.calls.length,0);
});
test('new questions animate, but completion choreography is not duplicated',()=>{
 const text={'.chapter-banner':'','.word-overview h1':'','.quiz h1':'after','.quiz .counter':'2','.feedback-title':'','.concept-body h1':''};
 const f=fixture({text});animateView(f.root,empty);assert.equal(f.calls.length,1);
 const done=fixture({kind:'completion-screen',completion:true,text});animateView(done.root,empty);assert.equal(done.calls.length,0);
});
