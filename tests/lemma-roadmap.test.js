import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {roadmapModel,renderRoadmap,currentLesson,lessonDetails} from '../lemmas/roadmap.js';
import {restoreProgress,validProgress} from '../lemmas/progress.js';
import {createTest,advanceTest,checkAnswer} from '../lemmas/assessment.js';
const deck=JSON.parse(readFileSync(new URL('../lemmas/data/deck.json',import.meta.url)));
const fresh=()=>restoreProgress(null,deck);
test('map reflects actual completion, preserves jump access and does not mutate progress',()=>{
 const p=fresh();p.practiced[0]=50;const before=structuredClone(p);
 let m=roadmapModel(p);assert.equal(m.nodes[0].done,false);assert.equal(m.completedSets,0);assert.equal(m.days[0].done,false);
 const html=renderRoadmap(p);assert.match(html,/data-set="0"/);assert.match(html,/data-node="day-0"/);assert.match(html,/data-node="review-0"/);assert.equal((html.match(/aria-pressed=/g)||[]).length,20);assert.doesNotMatch(html,/ disabled/);assert.deepEqual(p,before);
 for(const s of [0,1,2])p.flows[s]={phase:'done'};
 assert.equal(roadmapModel(p).days[0].done,false);
 p.exams['day-0']={test:{done:true}};m=roadmapModel(p);assert.equal(m.days[0].done,true);assert.equal(m.completedSets,3);assert.equal(m.active.key,'review-0');
});
test('second-pass map uses the alternating block, and resume follows saved activity',()=>{
 const p=fresh();p.set=1;p.flows[1]={phase:'learn',batch:2};assert.equal(roadmapModel(p).active.key,'set-1');
 p.day=11;let m=roadmapModel(p);assert.deepEqual(m.sets,[15,16,17]);assert.equal(m.nodes.length,2);assert.match(renderRoadmap(p),/Words 751–900/);
 p.activeExam='review-11';p.exams['review-11']={test:{done:false}};assert.equal(roadmapModel(p).active.key,'review-11');
});
test('restored full-pass rules preserve pending feedback and completed preview results with recovery',()=>{
 const p=fresh();p.flows[0].version=5;p.flows[0].phase='choice';
 const ids=deck.slice(0,10).map(c=>c.id);let t={...createTest('typed',ids),rules:3};
 const card=deck.find(c=>c.id===t.queue[0]);t=checkAnswer(t,'',card);p.flows[0].test=t;
 const before=structuredClone(p);assert.ok(validProgress(p,deck));const restored=restoreProgress(p,deck);
 assert.equal(restored.flows[0].version,6);assert.equal(restored.flows[0].test.rules,2);assert.deepEqual(restored.flows[0].test.feedback,t.feedback);assert.deepEqual(restored.previousPractice,before);assert.deepEqual(p,before);assert.ok(validProgress(restored,deck));assert.deepEqual(restoreProgress(restored,deck),restored);
 let completed=advanceTest(t);while(!completed.done){const c=deck.find(c=>c.id===completed.queue[completed.index]);completed=advanceTest(checkAnswer(completed,c.lemma,c));}
 p.flows[0]={version:5,phase:'complete',batch:0,index:9,test:completed};p.practiced[0]=10;
 const next=restoreProgress(p,deck);assert.equal(next.flows[0].phase,'complete');assert.deepEqual(next.flows[0].test,completed);assert.ok(validProgress(next,deck));
});

test('inspecting a node shows actual batch progress without advancing or starting it',()=>{
 const p=fresh();p.flows[0]={...p.flows[0],batch:2,index:3};p.practiced[0]=50;
 const before=structuredClone(p),node=roadmapModel(p).nodes[0],d=lessonDetails(p,node);
 assert.equal(d.complete,2);assert.equal(d.total,5);assert.equal(d.action,'Resume lesson');assert.equal(d.recognition,false);
 const html=renderRoadmap(p,{selectedNode:'set-0'});
 assert.match(html,/aria-expanded="true"/);assert.match(html,/2 of 5 learning batches complete/);assert.match(html,/Resume lesson/);assert.match(html,/id="lesson-detail"/);assert.deepEqual(p,before);
 assert.doesNotMatch(renderRoadmap(p,{selectedNode:'set-29'}),/id="lesson-detail"/);
 p.flows[0].phase='complete';assert.equal(lessonDetails(p,node).complete,3);
 p.flows[0].phase='set-ready';assert.equal(lessonDetails(p,node).complete,5);assert.match(lessonDetails(p,node).description,/recognition/);
 p.flows[0].phase='done';const done=lessonDetails(p,roadmapModel(p).nodes[0]);assert.equal(done.recognition,true);assert.equal(done.action,'View result');
});
test('jump target follows saved activity even when browsing another day',()=>{
 const p=fresh();p.set=7;p.flows[7]={...p.flows[0],batch:1};p.day=19;
 assert.deepEqual(currentLesson(p),{day:2,key:'set-7'});
 p.activeExam='review-11';p.exams['review-11']={day:11,test:{done:false}};
 assert.deepEqual(currentLesson(p),{day:11,key:'review-11'});
 p.exams['review-11'].test.done=true;assert.equal(currentLesson(p).key,'set-7');
 for(let s=0;s<30;s++)p.flows[s]={phase:'done'};
 assert.deepEqual(currentLesson(p),{day:0,key:'day-0'});
 for(let d=0;d<20;d++)p.exams[`day-${d}`]={day:d,test:{done:true}};
 assert.deepEqual(currentLesson(p),{day:19,key:'day-19'});
});
test('exam details distinguish full passes, repairs, checked feedback and fresh attempts',()=>{
 const p=fresh();let n=roadmapModel(p).nodes.find(n=>n.key==='day-0');
 assert.equal(lessonDetails(p,n).action,'Start test');
 p.exams['day-0']={type:'day',day:0,test:{queue:['a','b','c'],index:1,feedback:{correct:true},pass:2,mode:'full',done:false}};
 n=roadmapModel(p).nodes.find(n=>n.key==='day-0');assert.equal(lessonDetails(p,n).status,'Pass 2 · 2 of 3 checked');assert.equal(lessonDetails(p,n).action,'Resume test');
 p.exams['day-0'].test.mode='repair';assert.match(lessonDetails(p,n).status,/^Repair/);
 p.exams['day-0'].test.done=true;n=roadmapModel(p).nodes.find(n=>n.key==='day-0');assert.equal(lessonDetails(p,n).action,'Practice again');
});
