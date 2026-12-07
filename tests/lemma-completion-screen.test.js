import test from 'node:test';
import assert from 'node:assert/strict';
import {completionSummary,renderCompletion} from '../lemmas/completion-screen.js';
const fixture=()=>({set:0,flows:{0:{phase:'complete',batch:1,test:{done:true,ids:Array(10).fill('x'),firstCorrect:8,rules:2}}},exams:{},activeExam:null});
test('completion distinguishes batch recall from recognition and preserves original score',()=>{
 const d=fixture(),before=structuredClone(d);let s=completionSummary(d);assert.equal(s.count,10);assert.equal(s.progress.complete,2);assert.equal(s.progress.recognition,false);assert.equal(s.score,'8/10 first try');assert.deepEqual(d,before);
 d.flows[0].phase='set-ready';d.flows[0].batch=4;s=completionSummary(d);assert.equal(s.count,10);assert.equal(s.progress.complete,5);assert.match(s.note,/recognition test is next/);
 d.flows[0].phase='done';d.flows[0].test.ids=Array(50).fill('x');s=completionSummary(d);assert.equal(s.count,50);assert.equal(s.progress.recognition,true);
 d.flows[0].test.done=false;assert.equal(completionSummary(d),null);
});
test('exam completion keeps partial first attempts honest and has no invented set progress',()=>{
 const d=fixture();d.activeExam='review-11';d.exams[d.activeExam]={day:11,type:'review',test:{done:true,ids:Array(150).fill('x'),firstCorrect:7,firstAttempted:10,rules:3}};
 const s=completionSummary(d);assert.equal(s.count,150);assert.equal(s.label,'Day 12');assert.equal(s.progress,null);assert.match(s.score,/partial pass/);assert.match(s.note,/misses repaired/);
 const html=renderCompletion(s,'<button>Continue</button>');assert.match(html,/first try · partial pass/);assert.doesNotMatch(html,/completion-arrival/);assert.match(html,/150/);
});

test('reopened results retain the final medal style without triggering a celebration',()=>{
 const d=fixture();for(const [phase,reward] of [['complete','batch'],['set-ready','batch'],['done','set']]){d.flows[0].phase=phase;assert.match(renderCompletion(completionSummary(d),''),new RegExp(`data-reward="${reward}"`));}
 d.activeExam='day-0';d.exams['day-0']={day:0,type:'day',test:d.flows[0].test};
 const html=renderCompletion(completionSummary(d),'');assert.match(html,/data-reward="day"/);assert.doesNotMatch(html,/completion-arrival/);
});
