import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {animatePathProgress,pathSnapshot,pathChange} from '../lemmas/path-progress.js';
import {roadmapModel,lessonDetails} from '../lemmas/roadmap.js';
import {transition,createFlow} from '../lemmas/workflow.js';
const source=readFileSync(new URL('../lemmas/app.js',import.meta.url),'utf8');
const fixture=()=>({day:0,set:0,activeExam:null,flows:{0:{phase:'choice',batch:1}},exams:{}});
for(const mode of ['finish','cancel','interact','hidden'])test(`automatic card callback: ${mode}`,async()=>{
 const d=fixture(),before=pathSnapshot(d);d.flows[0].phase='complete';const events=new Map();let opened=0;
 const original=globalThis.document;globalThis.document={createElement:()=>({setAttribute(){},remove(){}})};
 try{
  const ownerDocument={addEventListener:(type,fn)=>events.set(type,fn),removeEventListener:type=>events.delete(type)};
  const cleanup=animatePathProgress({ownerDocument,querySelector:()=>({scrollIntoView(){}}),append(){}},pathChange(before,d),{reducedMotion:true,onComplete:()=>opened++});
  if(mode==='cancel')cleanup();if(mode==='interact')events.get('wheel')();if(mode==='hidden')events.get('visibilitychange')();
  await Promise.resolve();assert.equal(opened,mode==='finish'?1:0);assert.equal(events.size,0);cleanup();
 }finally{globalThis.document=original;}
});
test('fresh return opens the existing highlighted card after animation; ordinary home stays closed',()=>{
 const data=fixture();data.flows[0].phase='done';let finish,played=0;const inspected=[];
 const context={completionFeedback:{play(){}},data,pendingPathChange:{day:0,nextKey:'set-1'},roadmapSelection:null,view:'home',unmount(){},innerHeight:800,document:{querySelector:()=>null},app:{innerHTML:'',querySelector:()=>({getBoundingClientRect:()=>({top:100,bottom:180})})},renderRoadmap:()=>'<map>',animatePathProgress(_host,_change,options){played++;finish=options.onComplete;return ()=>{};},inspectLesson:key=>inspected.push(key)};
 runInNewContext(source.slice(source.indexOf('function home(){'),source.indexOf('\nfunction closeLessonDetails')),context);
 runInNewContext('home()',context);assert.equal(played,1);assert.equal(inspected.length,0);finish();assert.deepEqual(inspected,['set-1']);
 runInNewContext('home()',context);assert.equal(played,1);assert.equal(context.pendingPathChange,null);
 context.roadmapSelection='set-2';finish();assert.equal(inspected.length,1);
});
test('completed-batch card advances only when its action is clicked',()=>{
 const data=fixture();data.flows[0]={...createFlow(),phase:'complete',batch:1,test:{done:true}};
 const before=structuredClone(data),node=roadmapModel(data).nodes[0];assert.match(node.action,/data-resume-set/);assert.equal(lessonDetails(data,node).action,'Next batch');assert.deepEqual(data,before);
 const context={data,roadmapSelection:'set-0',SETS_PER_DAY:3,createFlow,transition,deck:[],idsForSet:()=>Array.from({length:50},(_,i)=>String(i)),view:'home',save(){},render(){}};
 runInNewContext(source.slice(source.indexOf('function openSet('),source.indexOf('\nfunction openExam')),context);
 runInNewContext('openSet(0,true)',context);assert.equal(data.flows[0].phase,'learn');assert.equal(data.flows[0].batch,2);assert.equal(context.view,'study');
});
