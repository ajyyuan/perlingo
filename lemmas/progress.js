import {restoreLessonTimes} from './stopwatch.js';
import {DAY_COUNT,SETS_PER_DAY,SCHEDULE_VERSION} from './schedule.js';
import {validExampleSeed,newExampleSeed} from './example-seed.js';
import {restore} from './session.js';
import {restoreFlows,completedCount,createFlow,migrateFlow} from './workflow.js';
import {restoreExams} from './exam-state.js';
export function restoreProgress(raw,deck){
 raw=migratePractice(migrateSchedule(raw,deck));
 const data=restore(raw,deck);data.scheduleVersion=SCHEDULE_VERSION;if(raw?.previousProgram)data.previousProgram=raw.previousProgram;if(raw?.previousPractice)data.previousPractice=raw.previousPractice;if(raw?.previousDayExams)data.previousDayExams=raw.previousDayExams;data.exampleSeed=validExampleSeed(raw?.exampleSeed)?raw.exampleSeed:0;data.answerSound=raw?.answerSound!==false;data.previousAssessment=raw?.previousAssessment||(Object.values(raw?.flows||{}).some(f=>![4,5,6].includes(f.version))?{flows:raw.flows,exams:raw.exams||{}}:null);data.flows=restoreFlows(raw?.flows,deck);data.practiced={};
 for(let s=0;s<30;s++){const n=raw?.practiced?.[s];data.practiced[s]=Math.max(Number.isInteger(n)&&n>=0&&n<=50&&n%10===0?n:0,completedCount(data.flows[s]));}
 Object.assign(data,restoreExams(raw,deck));
 data.activeExam=data.exams[raw?.activeExam]?raw.activeExam:null;
 if(!data.flows[data.set])data.flows[data.set]=createFlow();
 if(raw?.lessonTimes!==undefined)data.lessonTimes=restoreLessonTimes(raw.lessonTimes);
 return data;
}
export function validProgress(p,deck){
 if(!p||p.version!==2||!p.flows||!p.exams||!p.practiced||!Number.isInteger(p.set)||p.set<0||p.set>=30||!Number.isInteger(p.day)||p.day<0||p.day>=DAY_COUNT)return false;
 try{p=migratePractice(migrateSchedule(p,deck));const restored=restoreProgress(p,deck);return stable(restored)===stable(p.exampleSeed===undefined?{...p,exampleSeed:0}:p);}catch{return false;}
}

function stable(value){return JSON.stringify(value,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v);}

export function createCourseProgress(deck){return restoreProgress({version:2,exampleSeed:newExampleSeed()},deck);}

// Preserve a complete pre-program snapshot, including pending answers and archives.
function migrateSchedule(raw,deck){
 if(!raw||raw.scheduleVersion===SCHEDULE_VERSION)return raw;
 if(!raw.flows&&!raw.exams)return {...raw,scheduleVersion:SCHEDULE_VERSION};
 const p=structuredClone(raw);p.scheduleVersion=SCHEDULE_VERSION;
 p.previousProgram=structuredClone(raw);
 p.day=Number.isInteger(p.set)?Math.floor(p.set/SETS_PER_DAY):0;
 p.flows=Object.fromEntries(Object.entries(p.flows||{}).map(([k,f])=>[k,migrateFlow(f)]));
 p.previousDayExams={...(p.previousDayExams||{}),...(p.exams||{})};
 p.exams={};p.activeExam=null;
 return p;
}

function migratePractice(raw){
 if(!raw||!Object.values(raw.flows||{}).some(f=>[4,5].includes(f?.version))&&!Object.values(raw.exams||{}).some(e=>e.test?.rules===3&&!e.test.done))return raw;
 const p=structuredClone(raw);
 p.previousPractice??=structuredClone(raw);
 p.flows=Object.fromEntries(Object.entries(p.flows||{}).map(([k,f])=>[k,migrateFlow(f)]));
 for(const ex of Object.values(p.exams||{}))if(ex.test?.rules===3&&!ex.test.done)ex.test.rules=2;
 return p;
}
