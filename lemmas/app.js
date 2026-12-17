import {mountQuestionArt} from './study-art.js';
import {sampleStart,startSample,mountSamplePicker} from './illustration-preview.js';
import {bindCourseControls} from './course-controls.js';
import {createCourseMotion} from './course-motion.js';
import {animateLessonPanel,stopLessonPanels} from './lesson-panel-motion.js';
import {stopUIMotion} from './ui-motion.js';
import {enrollCompleted,startReview,recordReview,finishReview} from './retention.js';
import {createStopwatch,lessonTimeKey,lessonIsRunning,formatElapsed} from './stopwatch.js';
import {pathSnapshot,pathChange,animatePathProgress} from './path-progress.js';
import {completionSummary,renderCompletion} from './completion-screen.js';
import {renderRoadmap,roadmapModel,currentLesson} from './roadmap.js';
import {createRetryForms,submitAnswer,retryMessage} from './answer-attempt.js';
import {typedAnswers,typedPrompt,typedFeedbackAnswer,typedAnswerNote,typedInstruction} from './recall-policy.js';
import {SETS_PER_DAY,WORDS_PER_DAY,DAY_COUNT,blockForDay,setsForDay} from './schedule.js';
import {createCompletionFeedback} from './completion-feedback.js';
import {setCourseExampleSeed} from './row-examples.js';
import {exampleNoteHref} from './example-mode.js';
import {recallCue,contextFeedbackAnswer} from './recall-prompt.js';
import {highlightMatch} from './search-highlight.js';
import {searchCards,searchAllowed} from './search.js';
import {sentenceAudio} from './sentence-help.js';
import {bindCardPreview} from './card-preview.js';
import {createAccount} from '/src/account.js';
import {accountConfig} from '/src/account-config.js';
import {lemmaRemote,practicedWords,recommendAccount,progressDetails} from './account-store.js';
import {restoreProgress,validProgress,createCourseProgress} from './progress.js';
import {mountStudyCard} from './study-card.js';
import {keyboardCommand,moveIndex} from './keyboard.js';
import {cleanDictation} from './dictation-text.js';
import {createAnswerFeedback} from '/src/answer-feedback.js';
import {createRecordedDictation} from './recorded-dictation.js';
import {sentenceMarkup,wordButton} from './word-help.js';
import {examIds,restartExamTest,firstPassScore} from './exam-state.js';
import {createFlow,batchIds,completedCount,transition,finishTest} from './workflow.js';
import {createPracticeTest,advanceTest,currentChoiceOptions,normalize} from './assessment.js';
import {loadNotes} from './notes-library.js';
import {mountNote,notesOwnKeyboard,esc} from './note-view.js';
import {KEY,idsForSet} from './session.js';
import {createLemmaVoice} from './pronunciation.js';
const app=document.querySelector('#app'),warning=document.querySelector('#storage');
const voice=createLemmaVoice({onOpen:()=>{courseMotion.stopSound();dictation.cancel();completionFeedback.stop();answerAudio.stop();}});
voice.watchCard(app);
const answerAudio=createAnswerFeedback(voice,window.AudioContext||window.webkitAudioContext,{cueGain:.055*10*2.5});
const dictation=createRecordedDictation({
 onText:text=>{const input=app.querySelector('#answer');if(input&&!input.readOnly){const test=activeTest(),card=byId.get(test.queue[test.index]);const cleaned=cleanDictation(text,test.kind==='context'?card.context.answers:[],test.kind==='context'?card.context:null);input.value=cleaned;test.draft=cleaned;save();input.focus();}},
 onStatus:(state,message)=>{const b=app.querySelector('[data-action="dictate"]');if(b){const busy=['starting','listening','transcribing'].includes(state);b.dataset.listening=String(busy);b.dataset.state=state;const label=state==='transcribing'?'Cancel transcription':busy?'Stop dictation':'Dictate answer';b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(busy));b.title=['error','ended'].includes(state)&&message?message:label;b.setAttribute('aria-description',['error','ended'].includes(state)?message:'');}}
});
const microphone='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/></svg>';
const speaker='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg>';
let account=null;
let retryForms;
let deck,byId,notes,concepts,data,view='home',search='',unmount=()=>{},studyCard=null;
const params=new URLSearchParams(location.search);
const preview=params.get('preview');
const retentionPreview=preview==='retention';
const artPreview=preview==='illustrations';
const sampleProgress=retentionPreview||artPreview;
const sample=artPreview?sampleStart(params):null;
const courseMotion=createCourseMotion(app,{enabled:()=>data?.answerSound!==false});
let motionDirection=1,renderVersion=0;
bindCourseControls(document.body,{enabled:()=>data?.answerSound!==false});
const progressStorage=sampleProgress?sessionStorage:localStorage;
const progressKey=artPreview?KEY+sample.key:retentionPreview?KEY+':retention-preview':KEY;
const save=()=>{if(account?.save(data))return;try{progressStorage.setItem(progressKey,JSON.stringify(data));}catch{warning.hidden=false;warning.textContent='Progress could not be saved. Keep this tab open to continue.';}};
const stopwatch=createStopwatch();
function pauseStopwatch(){if(stopwatch.stop()===data)save();}
function updateStopwatch(){
 if(!document.hidden&&lessonIsRunning(data,view))stopwatch.start(data,lessonTimeKey(data));
 else pauseStopwatch();
 const el=app.querySelector('[data-stopwatch]');if(el)el.textContent=formatElapsed(stopwatch.elapsed());
}
setInterval(updateStopwatch,1000);
setInterval(()=>{if(stopwatch.checkpoint()===data&&data)save();},15000);
document.addEventListener('visibilitychange',()=>document.hidden?pauseStopwatch():updateStopwatch());
window.addEventListener('pagehide',pauseStopwatch);
window.addEventListener('pageshow',updateStopwatch);
const flow=()=>data.flows[data.set];
const dayCards=d=>deck.slice(blockForDay(d)*WORDS_PER_DAY,(blockForDay(d)+1)*WORDS_PER_DAY);
const setCount=d=>setsForDay(d).map(s=>data.flows[s]?.phase==='done').filter(Boolean).length;
const practiced=d=>setsForDay(d).map(s=>data.practiced[s]||0).reduce((a,b)=>a+b,0);
const activeTest=()=>data.activeExam?data.exams[data.activeExam].test:flow().test;
const button=(action,label,cls='primary')=>`<button class="${cls}" data-action="${action}">${label}</button>`;
const listen=c=>`<button class="listen" data-speak="${esc(c.lemma)}" aria-label="Listen to ${esc(c.lemma)}">${speaker}</button>`;
function head(label,count,badge='Learn'){return `<div class="study-head"><div class="study-label"><span class="phase-badge ${badge==='Learn'?'phase-new':'phase-review'}">${badge}</span><span class="eyebrow">${label}</span></div><span class="study-metrics"><span class="counter">${count}</span>${lessonIsRunning(data,view)?'<span class="lesson-stopwatch" data-stopwatch role="timer" aria-label="Lesson elapsed time" aria-live="off">'+formatElapsed(data.lessonTimes?.[lessonTimeKey(data)]||0)+'</span>':''}</span></div>`;}
function stage(title,copy,actions,label='Your progress'){
 app.innerHTML=`<section class="concept stage">${head(label,'',title.includes('complete')||title==='Ten checked.'?'Complete':'Next')}<div class="concept-body"><h1>${title}</h1><p class="muted">${copy}</p><div class="stage-actions">${actions}</div></div></section>`;
}
let roadmapSelection=null,pendingPathChange=null;
function home(){
 const change=pendingPathChange?.day===data.day?pendingPathChange:null;pendingPathChange=null;
 app.innerHTML=renderRoadmap(data,{selectedNode:roadmapSelection});
 if(change)completionFeedback.play('progress');
 if(change)unmount=animatePathProgress(app,change,{onComplete:()=>{
  if(document.hidden||!change.nextKey||view!=='home'||roadmapSelection||document.querySelector('dialog[open]'))return;
  const node=app.querySelector(`[data-node="${change.nextKey}"]`),rect=node?.getBoundingClientRect();
  if(rect&&(rect.top<16||rect.bottom>innerHeight-16))node.scrollIntoView({block:'nearest',behavior:'instant'});
  inspectLesson(change.nextKey);
 }});
}
function closeLessonDetails(restoreFocus=true){
 const key=roadmapSelection;roadmapSelection=null;
 const anchor=app.querySelector('#lesson-detail'),node=app.querySelector(`[data-node="${key}"]`);
 node?.setAttribute('aria-expanded','false');node?.removeAttribute('aria-controls');
 node?.closest('.trail-stop')?.classList.remove('is-selected');
 if(restoreFocus)node?.focus({preventScroll:true});
 if(anchor){
  anchor.style.pointerEvents='none';anchor.inert=true;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)anchor.remove();
  else animateLessonPanel(anchor.querySelector('.lesson-popover'),false,()=>anchor.remove());
 }
}
function inspectLesson(key){
 if(!roadmapModel(data).nodes.some(n=>n.key===key))return;
 if(roadmapSelection===key){closeLessonDetails();return;}
 roadmapSelection=key;render('#lesson-detail .journey-continue');completionFeedback.play('select');
 const anchor=app.querySelector('#lesson-detail'),trail=app.querySelector('.trail');
 const node=app.querySelector(`[data-node="${key}"]`);
 if(anchor&&trail&&node){
  const bounds=trail.getBoundingClientRect(),target=node.getBoundingClientRect();
  const height=anchor.getBoundingClientRect().height,width=anchor.getBoundingClientRect().width;
  const below=target.bottom+18,above=target.top-height-18;
  const top=below+height<=innerHeight-16?below:above>=16?above:Math.max(16,innerHeight-height-16);
  const center=Math.max(width/2+16,Math.min(innerWidth-width/2-16,target.left+target.width/2));
  anchor.style.top=`${top-bounds.top}px`;anchor.style.left=`${center-bounds.left}px`;
  anchor.classList.toggle('opens-above',top<target.top);
  animateLessonPanel(anchor.querySelector('.lesson-popover'),true);
 }
}
function jumpToCurrentLesson(){
 if(data.activeExam==='spaced'&&!data.exams.spaced.test.done){act('review-due');return;}
 if(data.exams[data.activeExam]?.legacy&&!data.exams[data.activeExam].test.done){view='study';render();return;}
 const target=currentLesson(data);roadmapSelection=null;data.day=target.day;save();
 render(`[data-node="${target.key}"]`);
 app.querySelector(`[data-node="${target.key}"]`)?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}


function learning(){
 const f=flow(),c=byId.get(batchIds(idsForSet(deck,data.set),f)[f.index]);
 studyCard=mountStudyCard(app,notes.get(c.id),concepts,{voice,speak,illustrated:true,heading:head(`Day ${Math.floor(data.set/SETS_PER_DAY)+1} · Set ${data.set+1} · Batch ${f.batch+1}`,`${String(f.index+1).padStart(2,'0')} / 10`),index:f.index});
 unmount=()=>{studyCard?.destroy();studyCard=null;};
}

function testView(){
 const t=activeTest();if(t.done){testDone();return;}
 const c=byId.get(t.queue[t.index]),choice=t.kind==='choice',context=t.kind==='context',feedback=t.feedback;
 const exam=data.activeExam?data.exams[data.activeExam]:null;
 const label=exam?.type==='spaced'?'Daily review':exam?.legacy?'Previous 150-word test':exam?`${context?'Context review · Day '+(exam.day+1):'Day test · Day '+(exam.day+1)}`:choice?`Set ${data.set+1} · 50 words`:`Set ${data.set+1} · Batch ${flow().batch+1}`;
 const prompt=choice?c.lemma:typedPrompt(c);
 if(choice){const options=currentChoiceOptions(t,c);if(options!==t.options){t.options=options;save();}}
 const sentence=context?sentenceMarkup(c.context,Boolean(feedback)):'';
 const expected=context?(feedback?.correct?contextFeedbackAnswer(c.context,feedback.response):c.context.answers[0]):choice?c.meaning:feedback?.correct?typedFeedbackAnswer(c,feedback.response,normalize):c.lemma;
 const cue=recallCue(c,t.kind);
 const explanation=context?`<p class="context-explanation">${esc(c.context.explanation)}</p><p class="hint">Headword: <span lang="es">${esc(c.lemma)}</span> · ${esc(c.meaning)}</p>`:'';
 app.innerHTML=`<section class="quiz typed">${head(label,`${t.index+1} / ${t.queue.length}`,t.mode==='repair'?'Repair':t.rules===3?'Recall':`Pass ${t.pass}`)}${context?`<p class="context-translation">${esc(c.context.example.translation)}</p>${cue?`<p class="test-cue">${esc(cue)}</p>`:''}<h1 class="context-sentence" lang="es">${sentence}${feedback?sentenceAudio(c.context.example.text):''}</h1>${!feedback?'<p id="audio-status" role="status"></p>':''}`:`<h1 class="word ${prompt.length>30?'long-word':''}" ${choice?'lang="es"':''}>${esc(prompt)}</h1>`}${context?'':`<p class="test-cue">${esc(cue)} · ${choice?'Choose the meaning':esc(typedInstruction(c))}</p>`}${choice?`<div class="choices" role="group" aria-label="Choose the English meaning">${t.options.map((value,i)=>`<button class="choice ${feedback&&value===c.meaning?'correct':''} ${feedback&&!feedback.correct&&value===feedback.response?'incorrect':''}" data-choice="${esc(value)}" ${feedback?'disabled':''}><span class="choice-letter">${String.fromCharCode(65+i)}</span>${esc(value)}${feedback&&value===c.meaning?'<span class="choice-mark">✓</span>':''}</button>`).join('')}</div>`:feedback?`<div class="answer-line ${feedback.correct?'sample-correct':'sample-correction'}"><input class="typed-answer" aria-label="Submitted answer" value="${esc(feedback.response||'')}" readonly></div>`:`<form id="answer-form"><label class="sr-only" for="answer">${context?'Missing Spanish word':'Spanish headword'}</label><div class="answer-line"><input class="typed-answer" id="answer" name="answer" lang="es" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="retry-hint" placeholder="${context?'One missing word…':'Type in Spanish…'}" value="${esc(feedback?.response??t.draft??'')}" ${feedback?'readonly':''}>${!feedback?`<div class="voice-input"><button type="button" class="plain dictation-mic" data-action="dictate" aria-label="Dictate answer" aria-pressed="false" title="Dictate in Spanish; stops after a pause. Audio is transcribed by Azure Speech." ${dictation.supported?'':'disabled'}>${microphone}</button></div>`:''}</div>${!feedback?`<div class="answer-tools"><details class="input-tools"><summary aria-label="Accented letters" title="Accented letters">áéñ</summary><div class="accent-keys">${[...'áéíóúüñ'].map(ch=>`<button type="button" data-accent="${ch}" aria-label="Insert ${ch}" ${feedback?'disabled':''}>${ch}</button>`).join('')}</div></details></div>`:''}<p id="retry-hint" class="hint" role="status">${t.retry?esc(retryMessage(t.retry,c.partOfSpeech)):''}</p>${!feedback?'<div class="test-actions"><button class="secondary" type="button" data-action="skip">Show answer</button><button class="primary" type="submit">Check →</button></div>':''}</form>`}<div class="test-feedback ${feedback?(feedback.correct?'is-correct':'is-incorrect'):''}" role="status">${feedback?`<p class="feedback-title">${feedback.correct?(t.kind==='typed'&&normalize(feedback.response)!==normalize(c.lemma)?'✓ Also correct':'✓ Correct'):context?(feedback.formError?'Right lemma; this sentence needs a different form:':'The target word in this sentence is:'):choice?'The matching meaning is:':'The headword for this card is:'}</p>${!feedback.correct&&feedback.response?`<p class="submitted-answer">You answered: ${esc(feedback.response)}</p>`:''}<p class="expected">${esc(expected)} ${!choice?listen({...c,lemma:expected}):''}</p>${!feedback.correct?'<p class="hint">This answer needs an unaided retry after this pass.</p>':''}${explanation}${t.kind==='typed'&&feedback.correct&&normalize(feedback.response)!==normalize(c.lemma)?`<p class="hint">This card teaches <span lang="es">${esc(c.lemma)}</span>.</p>`:''}${t.kind==='typed'&&typedAnswerNote(c)?`<p class="hint">${esc(typedAnswerNote(c))}</p>`:''}${context&&c.context.answerNote?`<p class="hint">${esc(c.context.answerNote)}</p>`:''}${(t.failures[c.id]||0)>=3?`<details class="relearn"><summary>Take a moment to relearn this word</summary><p>${esc(c.lemma)} — ${esc(c.meaning)}</p><p>${esc(notes.get(c.id).pattern)}</p><p>${esc(notes.get(c.id).tip)}</p></details>`:''}<p id="audio-status" role="status"></p>`:''}</div>${feedback?`<div class="continue-row">${button('continue','Continue →')}</div>`:''}<div class="test-footer">${exam&&!exam.legacy&&exam.type!=='spaced'?`<span class="restart-control">${button('restart-exam','Restart test','plain')}</span>`:''}<div class="quick-word rule-help"><button class="rule-trigger" aria-describedby="pass-info" type="button">Passing & scores ⓘ</button><div class="quick-meaning" id="pass-info" role="tooltip"><p>${t.rules===3?'Answer each question, then repair any misses unaided. No additional full pass is required.':'Complete a perfect full pass to clear this stage. Repair misses before a new full pass.'} Close spelling and form attempts can be corrected for full credit. Show answer counts as a miss.</p><p>${t.round===1?'First pass: '+t.firstCorrect+' correct so far':firstPassScore(t)}. This score stays separate.</p></div></div><button class="plain sound-toggle-label" type="button" data-action="answer-sound" aria-pressed="${data.answerSound!==false}">Sound ${data.answerSound!==false?'on':'off'}</button></div></section>`;
 mountQuestionArt(app,c.id);
 const form=app.querySelector('#answer-form');form?.querySelector('#answer').addEventListener('input',e=>{dictation.cancel();t.draft=e.target.value;save();});form?.addEventListener('submit',e=>{e.preventDefault();const input=form.querySelector('#answer');if(input.value.trim())submit(input.value);else input.focus();});
}

const completionFeedback=createCompletionFeedback({enabled:()=>data.answerSound!==false&&!document.hidden});
function syncSoundControls(){document.querySelectorAll('[data-action="answer-sound"],#reward-sound').forEach(b=>{b.textContent=`Sound ${data.answerSound!==false?'on':'off'}`;b.setAttribute('aria-pressed',String(data.answerSound!==false));});}
function toggleSound(){courseMotion.stopSound();if(!data)return;data.answerSound=data.answerSound===false;save();completionFeedback.stop();if(!data.answerSound)answerAudio.stop();syncSoundControls();}
document.querySelector('#reward-sound').onclick=toggleSound;
document.addEventListener('visibilitychange',()=>{if(document.hidden)completionFeedback.stop();});
window.addEventListener('pagehide',()=>completionFeedback.stop());

function testDone(){
 app.innerHTML=renderCompletion(completionSummary(data),button('home','Continue →')+(data.activeExam&&!data.exams[data.activeExam].legacy&&data.exams[data.activeExam].type!=='spaced'?`<span class="restart-control">${button('restart-exam','Restart test','plain')}</span>`:''));
}
function study(){
 if(data.activeExam){testView();return;}
 const f=flow();
 if(f.phase==='learn'){learning();return;}
 if(f.phase==='ready'){stage('Find the Spanish.','Type the ten headwords from their English meanings. Repair any misses, then complete a fully correct pass.',button('start-test','Start batch recall →')+button('previous','Look through them again','plain'),`Set ${data.set+1} · Batch ${f.batch+1}`);return;}
 if(['choice','test'].includes(f.phase)){testView();return;}
 testDone();
}
const searchDialog=document.createElement('dialog');searchDialog.className='lemma-search';searchDialog.setAttribute('aria-label','Find a word');
searchDialog.innerHTML='<button class="plain keyboard-close" data-close aria-label="Close search">×</button><label class="sr-only" for="search">Search Spanish or English</label><input class="search" id="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="list" placeholder="Search Spanish or English"><p id="matches" class="hint" role="status"></p><div id="list" role="listbox" aria-label="Matching words"></div>';
document.body.append(searchDialog);let searchAnchor;
searchDialog.querySelector('[data-close]').onclick=()=>searchDialog.close();
searchDialog.addEventListener('close',()=>{if(searchAnchor?.isConnected)searchAnchor.focus();});
searchDialog.querySelector('#search').addEventListener('input',e=>{search=e.target.value;renderList();});
function selectSearchRow(row){
 searchDialog.querySelectorAll('.search-row').forEach(el=>{el.classList.toggle('is-active',el===row);el.setAttribute('aria-selected',String(el===row));});
 const input=searchDialog.querySelector('#search');if(row)input.setAttribute('aria-activedescendant',row.id);else input.removeAttribute('aria-activedescendant');
}
searchDialog.addEventListener('focusin',e=>{const row=e.target.closest('.search-row');if(row){selectSearchRow(row);searchDialog.querySelector('#search').focus({preventScroll:true});}});
searchDialog.addEventListener('keydown',e=>{
 if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const input=searchDialog.querySelector('#search'),rows=[...searchDialog.querySelectorAll('.search-row')],row=e.target.closest('.search-row');
 if(e.target!==input&&!row)return;
 if(e.key==='Enter'&&e.target===input){const selected=searchDialog.querySelector('.search-row.is-active');if(selected){e.preventDefault();selected.click();}return;}
 if(!['ArrowDown','ArrowUp'].includes(e.key)||!rows.length)return;
 e.preventDefault();
 const i=rows.indexOf(searchDialog.querySelector('.search-row.is-active'));
 const next=rows[e.key==='ArrowDown'?(i+1)%rows.length:(i-1+rows.length)%rows.length];
 selectSearchRow(next);input.focus({preventScroll:true});next?.scrollIntoView({block:'nearest'});
});
function canSearch(){return searchAllowed(view,data.activeExam||['choice','test'].includes(flow().phase)?activeTest():null);}
function browse(){if(!canSearch())return;courseMotion.stop();searchAnchor=document.activeElement;dictation.cancel();completionFeedback.stop();answerAudio.stop();searchDialog.querySelector('#search').value=search;renderList();searchDialog.showModal();searchDialog.querySelector('#search').focus();}
function renderList(){const q=search.trim().toLocaleLowerCase(),matches=searchCards(deck,q);searchDialog.querySelector('#matches').textContent=`${matches.length} cards${matches.length>100?' · Showing first 100':''}`;searchDialog.querySelector('#list').innerHTML=matches.slice(0,100).map((c,i)=>`<a id="search-result-${i}" role="option" tabindex="-1" class="search-row" data-lemma-card="${esc(c.id)}" href="${esc(exampleNoteHref(c.id,{set:Math.ceil(c.rank/50)}))}"><span lang="es">${highlightMatch(c.lemma,q)}<small>${esc(c.partOfSpeech)}</small></span><span>${highlightMatch(c.meaning,q)}</span></a>`).join('');selectSearchRow(searchDialog.querySelector('.search-row'));searchDialog.querySelector('#list').scrollTop=0;}
function render(focus){
 stopLessonPanels();
 const previousView=courseMotion.capture(),version=++renderVersion,rewardPath=view==='home'&&pendingPathChange?.day===data.day;stopUIMotion();
 pauseStopwatch();
 unmount();unmount=()=>{};completionFeedback.stop();answerAudio.stop();dictation.cancel();document.body.dataset.view=view;
 if(view==='study'&&!data.activeExam)data.day=Math.floor(data.set/SETS_PER_DAY);
 document.querySelector('#total-progress').textContent=`Day ${data.day+1} · ${practiced(data.day)} / ${WORDS_PER_DAY} practiced`;
 enrollCompleted(data,deck);
 if(view==='home')home();else study();
 updateStopwatch();
 syncSoundControls();
 document.querySelector('#reward-sound').hidden=Boolean(app.querySelector('[data-action="answer-sound"]'));
 const searchButton=document.querySelector('#browse');searchButton.disabled=!canSearch();
 searchButton.title=searchButton.disabled?'Search is available after checking or revealing the answer':'';
 if(searchButton.disabled&&searchDialog.open)searchDialog.close();
 const motionDone=courseMotion.play(previousView,{rewardPath,direction:motionDirection});motionDirection=1;
 const fallback=view==='home'?'.day-heading .primary':'#answer, [data-action="continue"], .stage .primary, .choice:not(:disabled)';
 const focusView=()=>{if(version===renderVersion&&focus!==false&&!document.hidden&&!document.querySelector('dialog[open]'))(app.querySelector(focus||fallback)||app.querySelector(fallback))?.focus({preventScroll:view==='home'});};
 focusView();motionDone.then(focusView);
}
function openSet(set,advance=false){roadmapSelection=null;data.set=set;data.day=Math.floor(set/SETS_PER_DAY);data.activeExam=null;if(!data.flows[set])data.flows[set]=createFlow();if(advance){const f=data.flows[set];data.flows[set]=transition(f,f.phase==='complete'?'forward':'start-test',idsForSet(deck,set));}view='study';save();render();}
function openExam(key,restart=false){
 pauseStopwatch();roadmapSelection=null;
 const [type,d]=key.split('-'),day=Number(d);if(!['day','review'].includes(type)||!Number.isInteger(day)||day<0||day>=DAY_COUNT)return;
 if(restart||!data.exams[key]||data.exams[key].test.done){if(data.lessonTimes)delete data.lessonTimes[key];}
 if(restart&&data.exams[key])data.exams[key]={...data.exams[key],test:restartExamTest(data.exams[key].test)};
 else if(!data.exams[key]||data.exams[key].test.done)data.exams[key]={type,day,test:createPracticeTest(type==='review'?'context':'typed',examIds(deck,day))};
 data.activeExam=key;data.day=day;view='study';save();render('#answer');
}
function submit(response){
 const t=activeTest();if(t.done||t.feedback)return;
 const c=byId.get(t.queue[t.index]),next=submitAnswer(t,response,c,retryForms(c.id,t.kind==='context'?[c.lemma]:typedAnswers(c)));
 if(data.activeExam)data.exams[data.activeExam].test=next;else flow().test=next;
 if(!next.feedback){save();render('#answer');return;}
 if(data.activeExam)recordReview(data.exams[data.activeExam],c.id,next.feedback.correct&&!t.retry);
 if(t.kind==='typed')data.known[c.id]=next.feedback.correct;
 save();render('[data-action="continue"]');
 answerAudio.play({correct:next.feedback.correct,text:c.context&&t.kind==='context'?(next.feedback.correct?contextFeedbackAnswer(c.context,response):c.context.answers[0]):t.kind==='typed'&&next.feedback.correct?typedFeedbackAnswer(c,response,normalize):c.lemma,locale:'es-ES',label:'Spanish',enabled:data.answerSound!==false});
}
function act(action){
 motionDirection=action==='previous'?-1:1;
 let justCompleted=false;
 if(action==='review-due'){pauseStopwatch();enrollCompleted(data,deck);if(startReview(data)){roadmapSelection=null;view='study';save();render();}return;}
 if(action==='home'){roadmapSelection=null;view='home';save();render();return;}
 if(view!=='study')return;
 if(action==='answer-sound'){toggleSound();return;}
 if(['restart-exam','cancel-restart','confirm-restart'].includes(action)){
  const control=app.querySelector('.restart-control');if(!control||!data.activeExam)return;
  if(action==='confirm-restart'){if(control.dataset.confirmExam===data.activeExam)openExam(data.activeExam,true);return;}
  if(action==='cancel-restart'){delete control.dataset.confirmExam;control.innerHTML=button('restart-exam','Restart test','plain');control.querySelector('button').focus();return;}
  control.dataset.confirmExam=data.activeExam;
  control.innerHTML=`<span class="restart-question">Are you sure?</span>${button('cancel-restart','Cancel','plain')}${button('confirm-restart','Restart','plain')}`;
  control.querySelector('[data-action="cancel-restart"]').focus();return;
 }
 if(action==='notes'){studyCard?.openNotes();return;}
 if(action==='next'){openSet(Math.min(29,data.set+1));return;}
 if(action==='next-day'){data.day=Math.min(DAY_COUNT-1,data.day+1);view='home';save();render();return;}
 if(action==='dictate'){courseMotion.stopSound();const b=app.querySelector('[data-action="dictate"]');if(b?.dataset.listening==='true')dictation.stop();else{completionFeedback.stop();answerAudio.stop();dictation.start();}return;}
 if(action==='skip'){submit('');return;}
 if(action==='continue'){
  const t=activeTest();if(!t?.feedback)return;
  const previousPath=pathSnapshot(data);
  const next=advanceTest(t);justCompleted=next.done&&!t.done;if(data.activeExam)data.exams[data.activeExam].test=next;else data.flows[data.set]=finishTest(flow(),next);
  if(justCompleted){if(data.activeExam==='spaced')finishReview(data);else enrollCompleted(data,deck,undefined,true);}
  if(justCompleted&&data.activeExam!=='spaced')pendingPathChange=pathChange(previousPath,data);
 }else if(!data.activeExam)data.flows[data.set]=transition(flow(),action,idsForSet(deck,data.set));
 data.practiced[data.set]=Math.max(data.practiced[data.set]||0,completedCount(flow()));save();render('#answer, [data-action="start-test"]');
 if(justCompleted)completionFeedback.celebrate(app,data.activeExam==='spaced'?'batch':data.activeExam?'day':flow().phase==='done'?'set':'batch');
}
function speak(text){courseMotion.stopSound();completionFeedback.stop();answerAudio.stop();dictation.cancel();const mic=app.querySelector('[data-action="dictate"]');if(mic){mic.dataset.listening='false';mic.setAttribute('aria-pressed','false');mic.dataset.state='cancelled';mic.setAttribute('aria-label','Dictate answer');}voice.speak(text,'es-ES','Spanish',({message})=>{const s=document.querySelector('#audio-status');if(s)s.textContent=message||'';});}
document.querySelector('#home').onclick=()=>{if(deck){roadmapSelection=null;view='home';render();}};
document.querySelector('#browse').onclick=()=>{if(deck)browse();};
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!deck)return;
 if(b.dataset.legacy&&data.exams[b.dataset.legacy]?.legacy){pauseStopwatch();data.activeExam=b.dataset.legacy;view='study';save();render();return;}
 if(b.dataset.node){inspectLesson(b.dataset.node);return;}
 if(b.hasAttribute('data-close-lesson')){closeLessonDetails();return;}
 if(b.hasAttribute('data-jump-current')){jumpToCurrentLesson();return;}
 if(b.dataset.day!==undefined){roadmapSelection=null;motionDirection=Number(b.dataset.day)<data.day?-1:1;data.day=Number(b.dataset.day);save();render(`[data-day="${data.day}"]`);}
 else if(b.dataset.resumeSet!==undefined)openSet(Number(b.dataset.resumeSet),true);
 else if(b.dataset.set!==undefined)openSet(Number(b.dataset.set));
 else if(b.dataset.exam)openExam(b.dataset.exam);
 else if(b.dataset.choice!==undefined)submit(b.dataset.choice);
 else if(b.dataset.accent){const input=app.querySelector('#answer');input.setRangeText(b.dataset.accent,input.selectionStart,input.selectionEnd,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 else if(b.dataset.speak)speak(b.dataset.speak);
 else if(b.dataset.action)act(b.dataset.action);
});
document.addEventListener('click',e=>{
 if(view==='home'&&roadmapSelection&&!e.target.closest('.lesson-detail-anchor,[data-node]')&&!document.querySelector('dialog[open]'))closeLessonDetails(false);
});
app.addEventListener('pointerover',e=>{const w=e.target.closest('.quick-word');if(w&&!w.contains(e.relatedTarget))w.classList.remove('tip-dismissed');});
app.addEventListener('focusin',e=>e.target.closest('.quick-word')?.classList.remove('tip-dismissed'));
const mac=/Mac|iPhone|iPad/.test(navigator.platform);
document.querySelectorAll('[data-modifier]').forEach(el=>el.textContent=mac?'⌘':'Ctrl');
const shortcuts=document.querySelector('#keyboard-help');
let shortcutAnchor=null;
function showShortcuts(){shortcutAnchor=document.activeElement;shortcuts.showModal();}
document.querySelector('#keyboard-help-open').onclick=showShortcuts;
shortcuts.querySelector('[data-close]').onclick=()=>shortcuts.close();
shortcuts.addEventListener('close',()=>{if(shortcutAnchor?.isConnected)shortcutAnchor.focus();});
document.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(e.repeat&&['Enter',' '].includes(e.key)&&e.target.closest('button,input,summary')){e.preventDefault();return;}
 const overlay=Boolean(document.querySelector('dialog[open],#chunk-help:popover-open'));
 if(e.key==='Escape'&&!overlay){
  if(view==='home'&&roadmapSelection){e.preventDefault();closeLessonDetails();return;}
  if(app.querySelector('.restart-control[data-confirm-exam]')){e.preventDefault();act('cancel-restart');return;}
  app.querySelectorAll('.quick-word').forEach(w=>w.classList.add('tip-dismissed'));
  if(app.querySelector('[data-action="dictate"][aria-pressed="true"]')){dictation.cancel();app.querySelector('#answer')?.focus();e.preventDefault();return;}
  const detail=e.target.closest('details[open]');if(detail){detail.open=false;detail.querySelector('summary')?.focus();e.preventDefault();return;}
 }
 if(!deck)return;
 if(e.target.matches('.course-study .lesson-columns')&&['PageUp','PageDown','Home','End'].includes(e.key))return;
 const editing=Boolean(e.target.closest('input,textarea,select,[contenteditable=true]'));
 const notes=notesOwnKeyboard(e.target,false)||Boolean(e.target.closest('header,footer,details'));
 const learning=view==='study'&&!data.activeExam&&flow().phase==='learn';
 const choice=Boolean(app.querySelector('.choice:not(:disabled)'));
 const cardForms=Boolean(e.target.closest('.course-study .va-host'));
 const command=keyboardCommand(e,{editing,overlay,notes,learning,choice,cardForms,mac});
 if(command){
  if(command==='dictate'){const mic=app.querySelector('[data-action="dictate"]');if(!mic)return;e.preventDefault();act('dictate');}
  else if(command==='home'){e.preventDefault();act('home');}
  else if(command==='search'){e.preventDefault();browse();}
  else if(command==='help'){e.preventDefault();showShortcuts();}
  else if(command==='pronounce'){e.preventDefault();speak(byId.get(batchIds(idsForSet(deck,data.set),flow())[flow().index]).lemma);}
  else if(command==='sentence'){const sentence=app.querySelector('.course-study .lesson-uses .sentence-audio');if(sentence){e.preventDefault();sentence.click();}}
  else if(command.startsWith('choice-')){const b=app.querySelectorAll('.choice:not(:disabled)')[Number(command.slice(-1))];if(b){e.preventDefault();b.click();}}
  else {e.preventDefault();act(command);}
  return;
 }
 if(overlay||editing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat)return;
 const group=e.target.closest('.choices,.days');
 if(group){const buttons=[...group.querySelectorAll('button:not(:disabled)')],index=buttons.indexOf(e.target.closest('button')),next=moveIndex(e.key,index,buttons.length);if(next!==null&&index>=0){e.preventDefault();buttons[next].focus();}}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){answerAudio.stop();dictation.cancel();}});window.addEventListener('pagehide',()=>{answerAudio.stop();dictation.cancel();});
try{
 const response=await fetch('/lemmas/data/deck.json');if(!response.ok)throw Error('deck');const source=await response.json(),library=await loadNotes();notes=new Map(library.notes.map(n=>[n.id,n]));concepts=library.concepts;retryForms=createRetryForms(library.notes,library.contexts.values());bindCardPreview({notes:library.notes,concepts,voice,onOpen:()=>{courseMotion.stopSound();dictation.cancel();completionFeedback.stop();answerAudio.stop();}});
 deck=source.map(c=>({...c,meaning:notes.get(c.id).meaning,context:library.contexts.get(c.id)}));byId=new Map(deck.map(c=>[c.id,c]));let raw;
 try{raw=JSON.parse(progressStorage.getItem(progressKey));}catch{warning.hidden=false;warning.textContent='Saved progress is unavailable. This session can still be used.';}
 if(retentionPreview&&!raw){raw=createCourseProgress(deck);const ids=deck.slice(0,10).map(c=>c.id);raw.flows[0]={...createFlow(),phase:'complete',test:{...createPracticeTest('typed',ids),done:true,index:10,firstCorrect:10}};raw.practiced[0]=10;}
 data=raw?restoreProgress(raw,deck):createCourseProgress(deck);setCourseExampleSeed(data.exampleSeed);
 if(artPreview){
  if(!raw)startSample(data,sample);
  view='study';
 }
 if(!raw)save();
 render();
 if(!sampleProgress){account=createAccount({config:accountConfig,pack:'lemmas',storage:localStorage,
  getGuest:()=>restoreProgress(JSON.parse(localStorage.getItem(KEY)),deck),
  initialAccount:()=>createCourseProgress(deck),autoLink:true,offerGuestOnSignIn:true,recommendAccount,progressDetails,
  onProgressChoice:()=>{const dialog=document.querySelector('#course-account');if(!dialog.open)dialog.showModal();},remoteFactory:lemmaRemote,
  validate:p=>validProgress(p,deck),describe:p=>`day ${(p?.day||0)+1}, set ${(p?.set||0)+1}, card ${(p?.flows?.[p?.set]?.batch||0)*10+(p?.flows?.[p?.set]?.index||0)+1} · ${practicedWords(p)} words practiced`,
  apply:p=>{stopwatch.discard();dictation.cancel();answerAudio.stop();data=restoreProgress(p,deck);roadmapSelection=null;pendingPathChange=null;setCourseExampleSeed(data.exampleSeed);view='home';render();},
  onStorageError:()=>{warning.hidden=false;warning.textContent='Account progress could not be saved. Open Account for details.';}
 });
 account.mount();account.start();
 }else{
  document.querySelector('#account-open').hidden=true;
  warning.hidden=false;
  warning.innerHTML='Sample progress · your course is unchanged <button class="plain" id="reset-sample">Reset sample</button>';
  if(artPreview)mountSamplePicker(warning,sample);
  document.querySelector('#reset-sample').onclick=()=>{
   stopwatch.discard();
   progressStorage.removeItem(progressKey);
   location.reload();
  };
 }

}catch(error){app.innerHTML='<p>The deck could not load. Please reload this page.</p>';console.error(error);}

const accountDialog=document.querySelector('#course-account');
document.querySelector('#account-open').onclick=()=>{dictation.cancel();account?.mount();accountDialog.showModal();};
accountDialog.querySelector('[data-close]').onclick=()=>accountDialog.close();
accountDialog.addEventListener('close',()=>document.querySelector('#account-open').focus());
accountDialog.querySelector('[data-reset-course]').onclick=async()=>{
 if(!confirm('Reset all Lemmas progress and test results? You will stay signed in. This cannot be undone here.'))return;
 const status=accountDialog.querySelector('[data-reset-status]');
 try{const fresh=createCourseProgress(deck);
  if(!await account.reset(fresh)){localStorage.setItem(KEY+':recovery',JSON.stringify(data));localStorage.setItem(KEY,JSON.stringify(fresh));stopwatch.discard();data=fresh;setCourseExampleSeed(data.exampleSeed);view='study';render();}
  status.textContent='Course reset. Account sync status is shown above.';
 }catch(error){status.textContent=error.message;}
};
