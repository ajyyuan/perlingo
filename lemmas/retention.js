import {createTest,validTest} from './assessment.js';
import {completedCount} from './workflow.js';
export const REVIEW_GOAL=30;
export const INTERVALS=[1,3,7,14,30];
export function dateKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function addDays(day,n){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
const validDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export function restoreRetention(raw,deck){
 const ids=new Set(deck.map(c=>c.id)),cards={};
 for(const [id,r] of Object.entries(raw?.cards||{}))if(ids.has(id)&&validDay(r.due)&&Number.isInteger(r.step)&&r.step>=0&&r.step<INTERVALS.length&&Number.isInteger(r.reviews)&&r.reviews>=0&&(!r.last||validDay(r.last)))cards[id]={...r};
 return {cards,day:validDay(raw?.day)?raw.day:null,reviewed:Number.isInteger(raw?.reviewed)&&raw.reviewed>=0?raw.reviewed:0};
}
// Historical completion has no reliable calendar date: make it eligible now, not falsely recent.
export function enrollCompleted(data,deck,today=dateKey(),fresh=false){
 data.retention??=restoreRetention(null,deck);
 for(const [set,f] of Object.entries(data.flows))for(const c of deck.slice(Number(set)*50,Number(set)*50+completedCount(f)))if(!data.retention.cards[c.id])data.retention.cards[c.id]={due:fresh?addDays(today,1):today,step:0,reviews:0};
}
export function dueWords(data,today=dateKey()){return Object.entries(data.retention?.cards||{}).filter(([,r])=>r.due<=today).sort((a,b)=>a[1].due.localeCompare(b[1].due)||a[0].localeCompare(b[0])).map(([id])=>id);}
export function startReview(data,today=dateKey()){
 const old=data.exams.spaced;if(old&&!old.test.done){data.activeExam='spaced';return true;}
 const ids=dueWords(data,today).slice(0,10);if(!ids.length)return false;
 data.exams.spaced={type:'spaced',day:data.day,test:createTest('typed',ids),outcomes:{},applied:false};data.activeExam='spaced';if(data.lessonTimes)delete data.lessonTimes.spaced;return true;
}
export function recordReview(ex,id,correct){if(ex?.type==='spaced'&&!Object.hasOwn(ex.outcomes,id))ex.outcomes[id]=correct;}
export function finishReview(data,today=dateKey()){
 const ex=data.exams.spaced;if(!ex?.test.done||ex.applied)return;
 const r=data.retention;if(r.day!==today){r.day=today;r.reviewed=0;}
 for(const id of ex.test.ids){const old=r.cards[id];if(!old)continue;const good=ex.outcomes[id]===true,step=good?Math.min(old.step+1,INTERVALS.length-1):0;r.cards[id]={due:addDays(today,INTERVALS[step]),step,reviews:old.reviews+1,last:today};r.reviewed++;}
 ex.applied=true;
}
export function validReview(ex,deck){return ex?.type==='spaced'&&Number.isInteger(ex.day)&&ex.day>=0&&ex.day<30&&ex.test?.kind==='typed'&&ex.test.ids.length<=10&&validTest(ex.test,deck.map(c=>c.id))&&typeof ex.applied==='boolean'&&ex.outcomes&&Object.entries(ex.outcomes).every(([id,v])=>ex.test.ids.includes(id)&&typeof v==='boolean');}
