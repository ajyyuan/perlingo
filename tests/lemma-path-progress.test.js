import test from 'node:test';
import assert from 'node:assert/strict';
import {pathSnapshot,pathChange,animatePathProgress} from '../lemmas/path-progress.js';
import {renderRoadmap} from '../lemmas/roadmap.js';
const fresh=()=>({day:0,set:0,activeExam:null,flows:{0:{phase:'choice',batch:1}},exams:{}});
test('batch completion advances only batch markers, not set/day completion',()=>{
 const d=fresh(),before=pathSnapshot(d);d.flows[0].phase='complete';const copy=structuredClone(d),c=pathChange(before,d);
 assert.equal(c.kind,'batch');assert.equal(c.batches,2);assert.equal(c.after.completedSets,0);assert.equal(c.after.dayDone,false);assert.equal(c.nextKey,'set-0');assert.deepEqual(d,copy);
 d.flows[0]={phase:'set-ready',batch:4};assert.match(pathChange(before,d).announcement,/Recognition test next/);
});
test('recognition completion updates actual totals and points at next unfinished node',()=>{
 const d=fresh();d.flows[0]={phase:'test',batch:4};const before=pathSnapshot(d);d.flows[0].phase='done';const c=pathChange(before,d);
 assert.equal(c.kind,'node');assert.equal(c.after.completedSets,1);assert.equal(c.before.completedSets,0);assert.equal(c.nextKey,'day-0');assert.equal(c.after.dayDone,true);
 const html=renderRoadmap(d),prior=renderRoadmap({...d,flows:{0:{phase:'test',batch:4}}});
 assert.deepEqual([...html.matchAll(/--node-y:(\d+)px/g)].map(m=>m[1]),[...prior.matchAll(/--node-y:(\d+)px/g)].map(m=>m[1]));
 assert.equal(pathChange(pathSnapshot(d),d),null);
});
test('day completion, second-pass days and out-of-order navigation stay honest',()=>{
 const d=fresh();for(let i=0;i<3;i++)d.flows[i]={phase:'done',batch:4};d.activeExam='day-0';d.exams['day-0']={day:0,test:{done:false}};
 let before=pathSnapshot(d);d.exams['day-0'].test.done=true;let c=pathChange(before,d);assert.equal(c.after.completedDays,3);assert.equal(c.nextKey,'review-0');assert.equal(c.after.completedSets,3);
 d.day=11;d.activeExam='day-11';d.exams['day-11']={day:11,test:{done:false}};before=pathSnapshot(d);d.exams['day-11'].test.done=true;c=pathChange(before,d);assert.equal(c.after.dayDone,false);assert.equal(c.nextKey,'set-11');
 d.day=12;assert.equal(pathChange(before,d),null);
});
test('reduced motion announces the result without animations, and cleanup removes it',()=>{
 const d=fresh(),before=pathSnapshot(d);d.flows[0].phase='complete';const change=pathChange(before,d);let removed=false,scrolled=false,appended;
 const original=globalThis.document;globalThis.document={createElement:()=>({setAttribute(){},remove(){removed=true;}})};
 try{const cleanup=animatePathProgress({querySelector:()=>({scrollIntoView(){scrolled=true;}}),append(el){appended=el;}},change,{reducedMotion:true});assert.equal(scrolled,true);assert.equal(appended.textContent,change.announcement);cleanup();assert.equal(removed,true);}finally{globalThis.document=original;}
});

test('real completion records a transient change and returning home consumes it once',async()=>{
 const {readFileSync}=await import('node:fs'),{runInNewContext}=await import('node:vm');
 const {createTest,advanceTest}=await import('../lemmas/assessment.js');
 const {finishTest,completedCount}=await import('../lemmas/workflow.js');
 const source=readFileSync(new URL('../lemmas/app.js',import.meta.url),'utf8');
 const home=source.slice(source.indexOf('function home(){'),source.indexOf('\nfunction closeLessonDetails'));
 const handler=source.slice(source.indexOf('function act(action){'),source.indexOf('\nfunction speak(text)'));
 const ids=Array.from({length:10},(_,i)=>String(i));
 const t={...createTest('typed',ids),index:9,firstCorrect:10,feedback:{correct:true,response:'answer'}};
 const data={...fresh(),practiced:{},flows:{0:{phase:'choice',batch:0,index:9,test:t}}};
 const changes=[];
 const context={enrollCompleted(){},deck:[],data,view:'study',app:{innerHTML:''},roadmapSelection:null,pendingPathChange:null,unmount:()=>{},pathSnapshot,pathChange,advanceTest,finishTest,completedCount,save(){},activeTest:()=>data.flows[0].test,flow:()=>data.flows[0],renderRoadmap:()=>'<path>',animatePathProgress:(host,c)=>{changes.push(c);return ()=>{};},completionFeedback:{celebrate(){},play(){}},render(){if(context.view==='home')runInNewContext('home()',context);}};
 runInNewContext(home+'\n'+handler,context);runInNewContext("act('continue')",context);
 assert.equal(data.flows[0].phase,'complete');assert.equal(context.pendingPathChange.kind,'batch');assert.equal(changes.length,0);
 runInNewContext("act('home')",context);assert.equal(changes.length,1);assert.equal(context.pendingPathChange,null);
 runInNewContext('home()',context);assert.equal(changes.length,1);assert.equal(data.flows[0].phase,'complete');
});
