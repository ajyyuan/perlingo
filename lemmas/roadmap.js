import {dueWords,dateKey,REVIEW_GOAL} from './retention.js';
import {DAY_COUNT,SETS_PER_DAY,setsForDay} from './schedule.js';

const paths={
 star:'<path d="m16 3 4 8 9 1-6.5 6.3L24 28l-8-4.5L8 28l1.5-9.7L3 12l9-1Z"/>',
 check:'<path d="m7 16 6 6L26 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 book:'<path d="M4 6c5-2 9-1 12 2 3-3 7-4 12-2v20c-5-2-9-1-12 2-3-3-7-4-12-2Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 8v20M8 12l4 1m8 0 4-1M8 17l4 1m8 0 4-1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 trophy:'<path d="M9 4h14v10a7 7 0 0 1-14 0Zm4 18h6v5h-6Zm-4 5h14v3H9Z"/><path d="M9 7H4v5c0 4 3 6 7 6m12-11h5v5c0 4-3 6-7 6" fill="none" stroke="currentColor" stroke-width="2.5"/>',
 chat:'<path d="M5 5h22v17H15l-7 6v-6H5Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 11h12m-12 5h8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
 arrow:'<path d="M6 16h20m-8-8 8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
};
export const roadmapIcon=name=>`<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">${paths[name]||paths.star}</svg>`;
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Presentation only: completion comes from saved tests, never from rank or today's date.
export function roadmapModel(data){
 const day=data.day,sets=setsForDay(day),second=false;
 const nodes=second?[]:sets.map((set,i)=>{
  const f=data.flows[set],done=f?.phase==='done';
  return {key:`set-${set}`,action:`${['complete','set-ready'].includes(f?.phase)?'data-resume-set':'data-set'}="${set}"`,title:`Words ${set*50+1}–${(set+1)*50}`,label:`Set ${set+1}`,detail:done?'Set complete':!f?'Learn & recall':['set-ready','test'].includes(f.phase)?'Recognition test':`Batch ${f.batch+1} of 5`,done,started:Boolean(f),icon:'star'};
 });
 for(const [type,title,detail,icon] of [['day','Day challenge','Recall every word','trophy'],['review','In context','Optional sentence practice','chat']]){
  const key=`${type}-${day}`,ex=data.exams[key];
  nodes.push({key,action:`data-exam="${key}"`,title,label:type==='day'?'Challenge':'Practice',detail,done:Boolean(ex?.test.done),started:Boolean(ex),icon});
 }
 const resume=nodes.find(n=>!n.done&&n.key===(data.activeExam||`set-${data.set}`));
 const active=resume||nodes.find(n=>!n.done)||nodes[0];
 const days=Array.from({length:DAY_COUNT},(_,d)=>{
  const setDone=setsForDay(d).every(s=>data.flows[s]?.phase==='done');
  const done=setDone;
  return {day:d,done,selected:d===day};
 });
 return {day,sets,second,nodes,active,days,completedSets:Object.values(data.flows).filter(f=>f?.phase==='done').length};
}

const decoration=`<svg class="trail-garden" viewBox="0 0 160 150" aria-hidden="true"><ellipse cx="80" cy="128" rx="58" ry="9" fill="#dce9de"/><path d="M81 120C38 110 35 70 53 48c26 9 37 41 28 72" fill="#aacbb6"/><path d="M81 120c42-11 48-44 34-65-26 8-39 35-34 65" fill="#6da88b"/><path d="M80 123V73m0 28L58 75m23 33 24-30" fill="none" stroke="#3d785d" stroke-width="3" stroke-linecap="round"/><path d="m126 20 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#edb545"/><circle cx="39" cy="30" r="4" fill="#e99b80"/></svg>`;

export function currentLesson(data){
 const exam=data.activeExam&&data.exams[data.activeExam];
 if(exam&&!exam.test.done)return {day:exam.day,key:data.activeExam};
 if(data.flows[data.set]&&data.flows[data.set].phase!=='done')return {day:Math.floor(data.set/SETS_PER_DAY),key:`set-${data.set}`};
 const set=Array.from({length:30},(_,i)=>i).find(i=>data.flows[i]?.phase!=='done');
 if(set!==undefined)return {day:Math.floor(set/SETS_PER_DAY),key:`set-${set}`};
 const day=Array.from({length:DAY_COUNT},(_,i)=>i).find(i=>!data.exams[`day-${i}`]?.test.done);
 return {day:day??data.day,key:`day-${day??data.day}`};
}

export function lessonDetails(data,node){
 if(node.key.startsWith('set-')){
  const set=Number(node.key.slice(4)),f=data.flows[set];
  const complete=f?.phase==='done'?5:['set-ready','test'].includes(f?.phase)?5:(f?.batch||0)+(f?.phase==='complete'?1:0);
  return {complete,total:5,recognition:f?.phase==='done',phase:f?.phase,
   description:f?.phase==='done'?'All five batches and the recognition test are complete.':['set-ready','test'].includes(f?.phase)?'All five batches are complete. Next: the 50-word recognition test.':f?.phase==='complete'?'Batch complete. Continue to the next ten words.':f?.phase==='choice'?`Resume typed recall for batch ${f.batch+1}.`:`Learn ten words at a time, then test your recall.`,
   action:node.done?'View result':f?.phase==='complete'?'Next batch':f?.phase==='set-ready'?'Start recognition test':node.started?'Resume lesson':'Start lesson'};
 }
 const ex=data.exams[node.key],t=ex?.test;
 const checked=t?Math.min(t.queue.length,t.index+(t.feedback?1:0)):0;
 return {description:node.key.startsWith('review-')?'Complete a Spanish sentence using the word or form it needs.':'Type the Spanish headwords from their English prompts.',
  status:t?.done?'Complete':t?`${t.mode==='repair'?'Repair':`Pass ${t.pass}`} · ${checked} of ${t.queue.length} checked`:'50 words · full-pass test',
  action:node.done?'Practice again':node.started?'Resume test':'Start test'};
}

function lessonPanel(data,node){
 const d=lessonDetails(data,node);
 return `<section class="lesson-popover" aria-labelledby="lesson-detail-title"><button class="plain lesson-detail-close" data-close-lesson aria-label="Close lesson details">×</button><p class="journey-kicker">${safe(node.label)}</p><h3 id="lesson-detail-title">${safe(node.title)}</h3><p>${safe(d.description)}</p>${d.total?`<div class="batch-progress" aria-label="${d.complete} of 5 learning batches complete">${Array.from({length:5},(_,i)=>`<span class="${i<d.complete?'batch-done':i===d.complete?'batch-current':''}" aria-label="Batch ${i+1}: ${i<d.complete?'complete':i===d.complete?'next':'not complete'}">${i<d.complete?'✓':i+1}</span>`).join('')}</div><div class="lesson-progress-caption"><span>${d.complete} / 5 batches</span><span>${d.recognition?'✓ ':''}Recognition test</span></div>`:`<p class="lesson-test-status">${safe(d.status)}</p>`}<button class="journey-continue" ${node.action}>${safe(d.action)} ${roadmapIcon('arrow')}</button></section>`;
}

export function renderRoadmap(data,{selectedNode=null}={}){
 const m=roadmapModel(data),{day,sets,nodes,active}=m;
 const due=dueWords(data),pending=data.exams.spaced&&!data.exams.spaced.test.done,reviewed=data.retention?.day===dateKey()?data.retention.reviewed:0;
 const legacy=Object.entries(data.exams).find(([k,e])=>e.legacy&&!e.test.done);
 const reviewBar=due.length||pending||reviewed?`<div class="daily-review"><div><strong>Review today</strong><span>${due.length} due · ${reviewed} / ${REVIEW_GOAL} daily goal</span>${due.length>=REVIEW_GOAL?'<small>A review-only day is fine. New words can wait.</small>':''}</div>${due.length||pending?`<button class="secondary" data-action="review-due">${pending?'Resume review':`Review ${Math.min(10,due.length)} words`}</button>`:''}</div>`:'';
 const legacyBar=legacy?`<p class="legacy-review"><button class="plain" data-legacy="${safe(legacy[0])}">Resume previous 150-word ${legacy[1].type==='review'?'context test':'challenge'}</button></p>`:'';
 const done=nodes.filter(n=>n.done).length,selectedIndex=nodes.findIndex(n=>n.key===selectedNode);
 const xs=[150,230,260,210,130],step=180;
 const point=i=>[xs[i%xs.length],52+i*step];
 const line=nodes.map((_,i)=>{const [x,y]=point(i);if(!i)return `M${x} ${y}`;const [px,py]=point(i-1);return `C${px} ${py+90} ${x} ${y-90} ${x} ${y}`;}).join(' ');
 const totalHeight=nodes.length*step;
 const caption=active.done?(active.key.startsWith('set-')?'View result':'Practice again'):active.started?'Continue':'Let’s go';
 return `<section class="journey" aria-label="Your Spanish learning path"><div class="journey-main"><header class="journey-heading"><div><p class="journey-kicker">YOUR SPANISH JOURNEY</p><h1>One step closer.</h1></div><span class="language-medallion" aria-label="Spanish"><span></span></span></header><div class="journey-return"><button class="plain" data-jump-current>Jump to current lesson ↓</button></div>
${reviewBar}${legacyBar}
 <div class="chapter-banner ${m.second?'chapter-recall':''}"><div><span>DAY ${day+1} · ${m.second?'RECALL':'LEARN'}</span><h2>Words ${sets[0]*50+1}–${(sets.at(-1)+1)*50}</h2></div><div class="chapter-symbol">${roadmapIcon(m.second?'trophy':'book')}</div></div>
 <div class="trail" style="--trail-height:${totalHeight}px"><svg class="trail-line" viewBox="0 0 400 ${totalHeight}" preserveAspectRatio="none" aria-hidden="true"><path d="${line}"/></svg>${nodes.map((n,i)=>{const [x,y]=point(i),current=n===active,selected=n.key===selectedNode;return `<div class="trail-stop ${n.done?'is-done':current?'is-current':'is-ahead'} ${selected?'is-selected':''}" style="--node-x:${x/4}%;--node-y:${y}px">${current&&!n.done?'<span class="trail-callout">YOUR NEXT STEP</span>':''}<button class="trail-node ${n.icon==='trophy'?'node-gold':''}" data-node="${n.key}" aria-expanded="${selected}" ${selected?'aria-controls="lesson-detail"':''} aria-label="${safe(n.title)} · ${safe(n.done?'Complete':n.detail)} · Lesson details" ${current?'aria-current="step"':''}><span class="node-face">${roadmapIcon(n.done?'check':n.icon)}</span>${n.done?'<span class="node-spark">✦</span>':''}</button><div class="trail-label"><strong>${safe(n.title)}</strong><span>${safe(n.done?'Complete':n.detail)}</span>${n.key.startsWith('set-')?`<div class="node-batches" aria-label="${lessonDetails(data,n).complete} of 5 batches complete">${Array.from({length:5},(_,j)=>`<span class="${j<lessonDetails(data,n).complete?'filled':''}"></span>`).join('')}</div>`:''}</div></div>`;}).join('')}${selectedIndex>=0?`<div id="lesson-detail" class="lesson-detail-anchor" style="top:${point(selectedIndex)[1]+112}px">${lessonPanel(data,nodes[selectedIndex])}</div>`:''}${nodes.length>2?decoration:''}</div>
 ${day<DAY_COUNT-1?`<button class="next-chapter" data-day="${day+1}"><span><small>UP NEXT · DAY ${day+2}</small><strong>Words ${setsForDay(day+1)[0]*50+1}–${(setsForDay(day+1).at(-1)+1)*50}</strong></span>${roadmapIcon('arrow')}</button>`:'<div class="journey-finish"><span>✦</span><strong>The end of the path. Keep practicing.</strong></div>'}</div>
 <aside class="journey-side" aria-label="Journey progress"><div class="journey-side-inner"><div class="next-step-card"><div class="day-progress-ring" style="--progress:${done/nodes.length*100}%"><span>${done}<small>/ ${nodes.length}</small></span></div><p class="journey-kicker">DAY ${day+1}</p><h2>${done===nodes.length?'Nicely done.':'Make your next move.'}</h2><p>${safe(active.title)}</p><button class="journey-continue" ${active.action}>${caption} ${roadmapIcon('arrow')}</button></div>
 <div class="journey-overview"><div class="overview-title"><h2>Your route</h2><span>${m.days.filter(d=>d.done).length} / ${DAY_COUNT}</span></div><nav class="journey-days days" aria-label="Program days">${m.days.map(d=>`<button data-day="${d.day}" aria-label="Day ${d.day+1}${d.done?' · Complete':''}" aria-pressed="${d.selected}" class="${d.done?'day-done':''}">${d.done?roadmapIcon('check'):d.day+1}</button>`).join('')}</nav><div class="course-distance"><span>${roadmapIcon('star')}<strong>${m.completedSets}</strong> of 30 sets complete</span><div class="course-distance-track"><span style="width:${m.completedSets/30*100}%"></span></div></div></div></div></aside></section>`;
}
