import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {blockForDay,setsForDay} from '../lemmas/schedule.js';
import {examIds} from '../lemmas/exam-state.js';
import {createPracticeTest,createTest,checkAnswer,advanceTest,validTest} from '../lemmas/assessment.js';
import {restoreProgress,validProgress} from '../lemmas/progress.js';
const deck=JSON.parse(readFileSync(new URL('../lemmas/data/deck.json',import.meta.url)));
const finish=t=>{while(!t.done){const c=deck.find(c=>c.id===t.queue[t.index]);t=advanceTest(checkAnswer(t,c.lemma,c));}return t;};
test('both passes cover every card exactly once in the agreed order',()=>{
 const starts=[1,151,301,451,601,751,901,1051,1201,1351,1,751,151,901,301,1051,451,1201,601,1351];
 starts.forEach((rank,d)=>{assert.equal(blockForDay(d)*150+1,rank);assert.equal(setsForDay(d)[0]*50+1,rank);assert.deepEqual(examIds(deck,d),deck.slice(rank-1,rank+149).map(c=>c.id));});
 for(const offset of [0,10])assert.equal(new Set(Array.from({length:10},(_,d)=>examIds(deck,d+offset)).flat()).size,1500);
});
test('practice requires a full pass after repairs, including a new miss on a filler',()=>{
 const ids=deck.slice(0,10).map(c=>c.id);let t=createPracticeTest('typed',ids);
 for(let i=0;i<10;i++){const c=deck.find(c=>c.id===t.queue[t.index]);t=advanceTest(checkAnswer(t,i===9?'':c.lemma,c));}
 assert.equal(t.mode,'repair');assert.equal(t.firstCorrect,9);
 const filler=deck.find(c=>c.id===t.queue[0]);t=advanceTest(checkAnswer(t,'',filler));
 t=finish(t);assert.equal(t.done,true);assert.equal(t.pass,2);assert.equal(t.firstCorrect,9);assert.ok(validTest(t,ids));assert.deepEqual(advanceTest(t),t);
});
test('six-day recovery preserves old exams, typed drafts, feedback, completion and earlier archives',()=>{
 const p=restoreProgress(null,deck);p.scheduleVersion=2;p.set=5;p.day=1;
 const draft=createTest('typed',deck.slice(250,260).map(c=>c.id));draft.draft='saved';
 p.flows[5]={version:4,phase:'choice',batch:0,index:9,test:draft};
 const last=finish(createTest('typed',deck.slice(40,50).map(c=>c.id)));
 p.flows[0]={version:4,phase:'set-ready',batch:4,index:9,test:last};p.practiced[0]=50;
 p.exams['day-1']={type:'day',day:1,test:createTest('typed',deck.slice(250,500).map(c=>c.id))};p.activeExam='day-1';
 p.previousDayExams={historical:{saved:true}};
 const original=structuredClone(p);assert.ok(validProgress(p,deck));
 const next=restoreProgress(p,deck);assert.deepEqual(p,original);assert.deepEqual(next.previousProgram,original);
 assert.equal(next.day,1);assert.equal(next.flows[5].test.draft,'saved');assert.equal(next.flows[5].test.rules,2);
 assert.equal(next.flows[0].phase,'set-ready');assert.equal(next.practiced[0],50);assert.equal(next.activeExam,null);assert.deepEqual(next.exams,{});
 assert.deepEqual(next.previousDayExams.historical,{saved:true});assert.deepEqual(next.previousDayExams['day-1'],p.exams['day-1']);
 assert.ok(validProgress(next,deck));assert.deepEqual(restoreProgress(next,deck),next);
});
