import {firstPassScore} from './exam-state.js';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function completionSummary(data){
 const exam=data.activeExam&&data.exams[data.activeExam],f=data.flows[data.set],t=exam?exam.test:f.test;
 if(!t?.done)return null;
 if(exam)return {title:exam.type==='review'?'Context complete!':'Day challenge complete!',label:`Day ${exam.day+1}`,count:t.ids.length,unit:exam.type==='review'?'sentences checked':'words recalled',score:firstPassScore(t),note:t.rules===3?'Every answer recalled; misses repaired.':'You completed a perfect full pass.',progress:null};
 const done=f.phase==='done',ready=f.phase==='set-ready';
 return {title:done?'Set complete!':ready?'Five batches down!':'Ten words closer!',label:`Set ${data.set+1}${done?'':` · Batch ${f.batch+1} of 5`}`,count:done?50:10,unit:done?'meanings recognized':'words recalled',score:firstPassScore(t),note:done?'All five batches and the recognition test complete.':ready?'All 50 words practiced. Your recognition test is next.':t.rules===3?'Every answer recalled; misses repaired.':'You completed a perfect full pass.',progress:{complete:done||ready?5:f.batch+1,recognition:done}};
}
export function renderCompletion(summary,actions){
 if(!summary)return '';
 const s=summary;
 return `<section class="concept stage completion-screen" aria-labelledby="completion-title"><div class="concept-body"><div class="completion-hero" aria-hidden="true"><div class="completion-halo"></div><div class="completion-mark"><svg viewBox="0 0 64 64"><path d="m17 33 10 10 21-23"/></svg></div>${Array.from({length:12},(_,i)=>`<i class="completion-spark" style="--i:${i};--angle:${i*30}deg"></i>`).join('')}</div><p class="completion-eyebrow">${escape(s.label)}</p><h1 id="completion-title">${escape(s.title)}</h1><p class="completion-copy">${escape(s.note)}</p><div class="completion-stats"><div><strong>${s.count}</strong><span>${escape(s.unit)}</span></div><div><strong>${escape(s.score.split(' first try')[0])}</strong><span>first try${s.score.includes('partial pass')?' · partial pass':''}</span></div></div>${s.progress?`<div class="completion-batches" aria-label="${s.progress.complete} of 5 batches complete${s.progress.recognition?'; recognition test complete':''}">${Array.from({length:5},(_,i)=>`<span class="${i<s.progress.complete?'is-complete':''} ${i===s.progress.complete-1?'just-completed':''}">${i<s.progress.complete?'✓':i+1}</span>`).join('')}<span class="recognition ${s.progress.recognition?'is-complete just-completed':''}" aria-label="Recognition test ${s.progress.recognition?'complete':'remaining'}">★</span></div>`:''}<div class="stage-actions completion-actions">${actions}</div></div></section>`;
}
