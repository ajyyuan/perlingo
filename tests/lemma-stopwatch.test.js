import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createStopwatch,lessonTimeKey,lessonIsRunning,formatElapsed,restoreLessonTimes} from '../lemmas/stopwatch.js';
import {restoreProgress,validProgress} from '../lemmas/progress.js';
import {transition,createFlow} from '../lemmas/workflow.js';
import {completionSummary,renderCompletion} from '../lemmas/completion-screen.js';
import {createTest} from '../lemmas/assessment.js';
const deck=JSON.parse(readFileSync(new URL('../lemmas/data/deck.json',import.meta.url)));
test('elapsed time excludes paused intervals, checkpoints do not double count, reload resumes accumulated time',()=>{
 let now=0;const clock=createStopwatch({now:()=>now}),d=restoreProgress(null,deck);
 clock.start(d,'batch-0-0');now=1500;clock.checkpoint();now=2400;clock.stop();assert.equal(d.lessonTimes['batch-0-0'],2400);
 now=50000;const restored=restoreProgress(JSON.parse(JSON.stringify(d)),deck);assert.ok(validProgress(restored,deck));clock.start(restored,'batch-0-0');now=51000;assert.equal(clock.elapsed(),3400);clock.stop();assert.equal(restored.lessonTimes['batch-0-0'],3400);
 clock.stop();assert.equal(restored.lessonTimes['batch-0-0'],3400);
});
test('learning, readiness and retries share a batch; next batch, recognition and exams have separate clocks',()=>{
 const d=restoreProgress(null,deck),ids=deck.slice(0,50).map(c=>c.id);
 for(const phase of ['learn','ready','choice']){d.flows[0].phase=phase;assert.equal(lessonTimeKey(d),'batch-0-0');assert.ok(lessonIsRunning(d,'study'));}
 d.flows[0].phase='complete';assert.equal(lessonIsRunning(d,'study'),false);d.flows[0]=transition(d.flows[0],'forward',ids);assert.equal(lessonTimeKey(d),'batch-0-1');
 d.flows[0]={...createFlow(),phase:'set-ready',batch:4};assert.equal(lessonTimeKey(d),'batch-0-4');d.flows[0]=transition(d.flows[0],'start-test',ids);assert.equal(lessonTimeKey(d),'set-0');
 d.activeExam='day-0';d.exams['day-0']={test:{done:false}};assert.equal(lessonTimeKey(d),'day-0');assert.equal(lessonIsRunning(d,'home'),false);d.exams['day-0'].test.done=true;assert.equal(lessonIsRunning(d,'study'),false);
});
test('account replacement discards an active clock and malformed saved times are filtered',()=>{
 let now=0;const clock=createStopwatch({now:()=>now}),a={},b={};clock.start(a,'day-0');now=1000;clock.discard();clock.start(b,'day-0');now=1200;clock.stop();assert.equal(a.lessonTimes['day-0'],0);assert.equal(b.lessonTimes['day-0'],200);
 assert.deepEqual(restoreLessonTimes({'batch-0-0':1200,'set-29':0,'day-30':4,'day-0':-1,'review-0':Infinity,bad:5}),{'batch-0-0':1200,'set-29':0});
});
test('completion shows recorded time only, and formatting handles minute boundaries',()=>{
 const d=restoreProgress(null,deck);d.flows[0]={...createFlow(),phase:'complete',test:{...createTest('typed',deck.slice(0,10).map(c=>c.id)),done:true}};
 assert.doesNotMatch(renderCompletion(completionSummary(d),''),/lesson time/);
 d.lessonTimes={'batch-0-0':222999};assert.match(renderCompletion(completionSummary(d),''),/3:42 <span>lesson time/);
 assert.equal(formatElapsed(59999),'0:59');assert.equal(formatElapsed(60000),'1:00');assert.equal(formatElapsed(3600000),'60:00');
});
