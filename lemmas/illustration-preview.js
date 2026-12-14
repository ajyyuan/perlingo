import {DAY_COUNT,WORDS_PER_DAY,setsForDay} from './schedule.js';
import {BATCH,createFlow} from './workflow.js';

const batchCount=WORDS_PER_DAY/BATCH;
export function sampleStart(params){
 const read=(key,max)=>{
  const value=Number(params.get(key));
  return Number.isInteger(value)&&value>=1&&value<=max?value:1;
 };
 const day=read('day',DAY_COUNT),batch=read('batch',batchCount);
 return {day,batch,key:':art-preview-'+day+'-'+batch};
}

export function startSample(data,{day,batch}){
 data.day=day-1;
 data.set=setsForDay(data.day)[0];
 data.flows[data.set]={...createFlow(),batch:batch-1};
}

export function mountSamplePicker(host,start){
 const picker=document.createElement('span');
 picker.className='sample-picker';
 for(const [key,label,count] of [['day','Day',DAY_COUNT],['batch','Batch',batchCount]]){
  const select=document.createElement('select');
  select.setAttribute('aria-label','Preview starting '+key);
  for(let n=1;n<=count;n++)select.add(new Option(label+' '+n,n,false,start[key]===n));
  select.onchange=()=>{
   const url=new URL(location.href);
   url.searchParams.set(key,select.value);
   location.assign(url);
  };
  picker.append(select);
 }
 host.querySelector('button').before(picker);
}
