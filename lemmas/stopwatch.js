// Only accumulated visible lesson time is saved; wall-clock timestamps never persist.
export function lessonTimeKey(data){
 if(data.activeExam)return data.activeExam;
 const f=data.flows[data.set];
 return f.phase==='test'||f.phase==='done'?`set-${data.set}`:`batch-${data.set}-${f.batch}`;
}
export function lessonIsRunning(data,view){
 if(!data||view!=='study')return false;
 if(data.activeExam)return !data.exams[data.activeExam].test.done;
 return ['learn','ready','choice','test'].includes(data.flows[data.set].phase);
}
export function restoreLessonTimes(raw){
 return Object.fromEntries(Object.entries(raw&&typeof raw==='object'?raw:{}).filter(([key,value])=>
 /^(?:batch-(?:[0-9]|[12][0-9])-[0-4]|set-(?:[0-9]|[12][0-9])|spaced|(?:legacy-)?(?:day|review)-(?:[0-9]|[12][0-9]))$/.test(key)&&Number.isFinite(value)&&value>=0));
}
export function formatElapsed(ms){const seconds=Math.floor(Math.max(0,ms)/1000);return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;}
export function createStopwatch({now=()=>performance.now()}={}){
 let owner=null,key=null,since=0;
 function checkpoint(){
  if(!owner)return null;
  const end=now();owner.lessonTimes[key]+=Math.max(0,end-since);since=end;return owner;
 }
 return {
  start(data,nextKey){if(owner===data&&key===nextKey)return;this.stop();owner=data;key=nextKey;owner.lessonTimes??={};owner.lessonTimes[key]??=0;since=now();},
  checkpoint,
  stop(){const changed=checkpoint();owner=null;key=null;return changed;},
  elapsed(){return owner?owner.lessonTimes[key]+Math.max(0,now()-since):0;},
  // Account replacement must not save the previous account into the new one.
  discard(){owner=null;key=null;}
 };
}
