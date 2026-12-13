import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {restoreProgress,validProgress} from '../lemmas/progress.js';
import {createTest,advanceTest,checkAnswer} from '../lemmas/assessment.js';
import {createFlow} from '../lemmas/workflow.js';
import {enrollCompleted,dueWords,startReview,recordReview,finishReview,addDays} from '../lemmas/retention.js';
const deck=JSON.parse(readFileSync(new URL('../lemmas/data/deck.json',import.meta.url)));
const completeBatch=()=>({...createFlow(),phase:'complete',test:{...createTest('typed',deck.slice(0,10).map(c=>c.id)),done:true,index:10,firstCorrect:10}});
test('migration preserves completed batches, pending answers, clocks and resumable old challenges without resetting sets',()=>{
 const old=restoreProgress(null,deck);old.scheduleVersion=3;old.set=7;old.day=2;old.flows[0]=completeBatch();old.flows[7]={...createFlow(),phase:'choice',test:createTest('typed',deck.slice(350,360).map(c=>c.id))};old.flows[7].test.draft='pend';
 old.exams['day-11']={type:'day',day:11,test:createTest('typed',deck.slice(750,900).map(c=>c.id))};old.activeExam='day-11';old.lessonTimes={'batch-7-0':12500,'day-11':8000};
 const next=restoreProgress(old,deck);assert.equal(next.day,7);assert.deepEqual(next.flows,old.flows);assert.equal(next.activeExam,'legacy-day-11');assert.equal(next.exams[next.activeExam].test.ids.length,150);assert.equal(next.exams[next.activeExam].day,15);assert.equal(next.lessonTimes['legacy-day-11'],8000);assert.deepEqual(next.previousThirtyDayProgram,old);assert.ok(validProgress(next,deck));assert.deepEqual(restoreProgress(next,deck),next);
});
test('historical completion is due now, new completion is due tomorrow, enrollment never postpones due words',()=>{
 const p=restoreProgress(null,deck);p.flows[0]=completeBatch();enrollCompleted(p,deck,'2026-12-09');assert.equal(dueWords(p,'2026-12-09').length,10);enrollCompleted(p,deck,'2026-12-12',true);assert.equal(dueWords(p,'2026-12-12').length,10);
 const q=restoreProgress(null,deck);q.flows[0]=completeBatch();enrollCompleted(q,deck,'2026-12-09',true);assert.equal(dueWords(q,'2026-12-09').length,0);assert.equal(dueWords(q,'2026-12-10').length,10);
});
test('reviews resume pending feedback and schedule each word once from its first result, including across midnight',()=>{
 let p=restoreProgress(null,deck);p.flows[0]=completeBatch();enrollCompleted(p,deck,'2026-12-09');assert.ok(startReview(p,'2026-12-09'));
 let ex=p.exams.spaced;const missed=ex.test.queue[0];let c=deck.find(c=>c.id===missed);ex.test=checkAnswer(ex.test,'',c);recordReview(ex,c.id,false);
 p=restoreProgress(JSON.parse(JSON.stringify(p)),deck);assert.ok(validProgress(p,deck));assert.ok(startReview(p,'2026-12-10'));ex=p.exams.spaced;assert.equal(ex.test.feedback.correct,false);ex.test=advanceTest(ex.test);
 while(!ex.test.done){c=deck.find(c=>c.id===ex.test.queue[ex.test.index]);ex.test=checkAnswer(ex.test,c.lemma,c);recordReview(ex,c.id,true);ex.test=advanceTest(ex.test);}
 assert.equal(ex.test.pass,2);finishReview(p,'2026-12-10');assert.equal(p.retention.cards[missed].due,'2026-12-11');const other=ex.test.ids.find(id=>id!==missed);assert.equal(p.retention.cards[other].due,'2026-12-13');assert.equal(p.retention.reviewed,10);finishReview(p,'2026-12-11');assert.equal(p.retention.reviewed,10);assert.equal(dueWords(p,'2026-12-11').length,1);assert.ok(validProgress(p,deck));
});
test('overdue words stay due without duplication; calendar arithmetic handles year and leap boundaries',()=>{
 assert.equal(addDays('2026-12-31',1),'2027-01-01');assert.equal(addDays('2028-02-28',1),'2028-02-29');
 const p=restoreProgress(null,deck);p.flows[0]=completeBatch();enrollCompleted(p,deck,'2026-01-01');assert.equal(dueWords(p,'2026-12-09').length,10);assert.equal(startReview(p,'2025-12-31'),false);
});
