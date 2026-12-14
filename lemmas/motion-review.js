import {mountControlReview} from './control-review.js';
import {mountLessonDetailReview} from './lesson-detail-review.js';
import {createAnswerFeedback} from '../src/answer-feedback.js';
import {createRewardSound} from './reward-sound.js';
import {lessonReviewTiming} from './lesson-review-timing.js';
import {mountLessonReview} from './lesson-review.js';
import {animateNavigationReview,dayTiming} from './navigation-review-motion.js';
import {entrySoundOptions,entrySoundOption} from './lesson-entry-sound-options.js';
import {createLessonEntrySound} from './lesson-entry-sound.js';
import {animateLessonEntry} from './lesson-entry-motion.js';
import {animateView,viewSnapshot,reveal,stopUIMotion,removeAfterExit} from './ui-motion.js';
import {renderCompletion} from './completion-screen.js';
import {createCompletionFeedback} from './completion-feedback.js';
import {mountStudyCard} from './study-card.js';
import {loadNotes} from './notes-library.js';
import {openVerbGuide} from './verb-guide-view.js';
import {renderRoadmap} from './roadmap.js';
import {restoreProgress} from './progress.js';
import {createFlow} from './workflow.js';
import {pathSnapshot,pathChange,animatePathProgress} from './path-progress.js';
const cases=[
 ['enter','Navigation','Enter a lesson','Felt selected · Motion + sound: the roadmap sweeps left, the lesson slides in with a small overshoot, then its contents arrive in sequence. Press Enter lesson, or Replay to watch again. Replay to hear Felt with the same animation. Sound starts on; mute to compare. Reduced motion skips the sequence and its sound. Review-only; not applied to the course.'],
 ['home','Navigation','Return to roadmap','The lesson sweeps right as the roadmap returns from the left; its banner and nodes settle in sequence. Ordinary return only, without a completion reward. Sound texture remains open. Review-only.'],
 ['day','Navigation','Switch day','Next day slides the path left; Previous day reverses it. The day controls stay anchored while the banner and nodes settle with a small bounce. Try both directions. Sound texture remains open. Review-only.'],
 ['word','Lessons','Next / previous word','The whole card—surface, header, word, forms and controls—slides out as one piece; the next card glides in with a small overshoot. Try Next and Previous. Replay resets and advances. Choose a sound button to replay. Sound remains undecided; review-only.'],
 ['word-layout','Lessons','Word with a different layout','Move between casa and con to compare a card with forms and one without. The entire card moves as one piece, including its header and controls; its height adjusts with the layout. Try both directions. Choose a sound button to replay. Sound remains undecided; review-only.'],
 ['question','Lessons','Next question','The entire question card slides away, including its surface, header and controls; the next card arrives as one piece. Choose a sound button to replay. Sound remains undecided; review-only.'],
 ['stage','Lessons','Lesson stage change','Continue hands learning over to recall with an upward lift and soft landing. Then try Start recall for a full-card upward entrance with the warmer Felt sound. Choose a sound button to replay. Sound remains undecided; review-only.'],
 ['correct','Lessons','Correct answer','Answer pulse and staged feedback entrance, with the original rising two-note app sound. Check the sample or press Replay; the sample omits spoken pronunciation.'],
 ['incorrect','Lessons','Revealed / incorrect answer','Correction nudge and staged feedback entrance, with the original falling two-note app sound. Reveal the correction or press Replay; the sample omits spoken pronunciation.'],
 ['example','Lessons','Change usage example','Change the example beneath a stationary word heading; the old example lifts out as the new sentence and translation arrive together. Try both directions. Tap sound. Review-only.'],
 ['translation','Lessons','Hide / show translation','Use the eye on the real card to fold the translation away and unfold it again. Replay resets to visible and hides it. Tap sound. Review-only.'],
 ['node','Roadmap','Open / close lesson details','Click a node to hear the original lesson-card tap, or press Replay. Anchored scale/lift entrance and contracting exit; closing is silent. Close with ×, Escape or the selected node.'],
 ['controls','Controls','Hover / press / focus','Press and release the controls: the whole button compresses and springs back. Hover and keyboard focus stay silent. With the selected Tap sound. Review-only.'],
 ['road-controls','Controls','Roadmap buttons','Press the lesson nodes, Jump to current lesson and next-day controls. Springs preserve their anchored positions; selection is only a sample. With the selected Tap sound. Review-only.'],
 ['disclosure','Controls','Expand / collapse details','Open and close Usage notes: the space unfolds with the content and the selected Tap sound. Try rapid toggles, keyboard activation and Replay. Review-only.'],
 ['popover','Overlays','Explanation popover','Open, then click outside or press Escape. 160ms fade + 200ms, 4px movement.'],
 ...['Search','Keyboard help','Account','Pronunciation','Grammar','More info','Course lookup','Verb guide'].map((name,i)=>['dialog-'+i,'Overlays',name+' dialog','Replay opens a representative native dialog using the shared production CSS. Close it or press Escape to inspect the exit. Content is a sample; no account or audio settings are changed.']),
 ['forms','Forms','Mood accordion','Use Indicative / Subjunctive / Imperative on the real card. Existing 220ms height transition.'],
 ['magnify','Forms','Form magnifier','Click a tense title, select another, then press Escape. Existing 240ms enlargement and 200ms return.'],
 ['guide','Forms','Verb guide tiles','Open the real guide; hover or focus tiles to inspect expansion and retreat.'],
 ['batch','Rewards','Batch completion','Replay the actual medal, particles, text, score reels and batch markers. Sound is optional.'],
 ['set','Rewards','Set completion','Replay the actual set completion choreography.'],
 ['day-reward','Rewards','Day challenge completion','Replay the actual day laurels, star finale and coordinated reward.'],
 ['path-batch','Rewards','Batch progress on path','Replay the actual batch marker update on a sample roadmap.'],
 ['path-set','Rewards','Completed node → next lesson','Replay the actual node reward, path trace and automatic next-card entrance.'],
 ['still','Intentional stillness','Selection / timer / saved result','No new view entrance should run on a timer tick, a selection-only redraw or a restored completion screen. Replay redraws the same state.']
];
const host=document.querySelector('#demo'),key='perlingo:motion-review:v1';
let reviews={};try{reviews=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
let selected=cases.some(c=>c[0]===location.hash.slice(1))?location.hash.slice(1):cases[0][0],cleanup=()=>{},generation=0;
const sound=createCompletionFeedback({enabled:()=>Boolean(host.querySelector('[data-sound]')?.checked)});
const voice={stop(){},speak(){},watchCard(){return ()=>{};}};
const originalAnswerSound=createAnswerFeedback(voice,globalThis.AudioContext||globalThis.webkitAudioContext,{cueGain:.055*10*2.5});
const originalCardSound=createRewardSound({enabled:()=>entrySoundEnabled&&!document.hidden});
function stopOriginalSounds(){originalAnswerSound.stop();originalCardSound.stop();}
let bank,deck,entrySoundEnabled=true,entryOption='felt';
const chosenSounds={enter:'felt',home:'felt-swoosh',day:'felt-swoosh',word:'light-swoosh','word-layout':'light-swoosh',question:'light-swoosh',stage:'light-swoosh'};
const entrySound=createLessonEntrySound({enabled:()=>entrySoundEnabled&&!document.hidden});
document.addEventListener('visibilitychange',()=>{if(document.hidden){entrySound.stop();stopOriginalSounds();}});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)entrySound.stop();});
const head='<div class="study-head"><span>Day 1 · Batch 1</span><span class="counter">1 / 10</span></div>';
const word=(text='casa',forms=true)=>`<section class="course-study ${forms?'':'no-form-table'}">${head}<div class="lesson-columns"><div class="word-overview"><h1>${text}</h1><p class="meaning-main">${text==='casa'?'house':'with'}</p><p>${text==='casa'?'Una casa pequeña.':'Voy con Ana.'}</p></div>${forms?'<div><h2>Forms</h2><p>casa · casas</p></div>':''}</div><div class="lesson-footer"><button class="primary">Next word →</button></div></section>`;
const quiz=(prompt='house',feedback='')=>`<section class="quiz typed">${head}<h1>${prompt}</h1><p class="test-cue">Type the Spanish word</p>${feedback?`<div class="test-feedback"><p class="feedback-title">${feedback}</p><p class="expected">casa</p>${feedback==='Correct'?'':'<p class="hint">Try this word again after the pass.</p>'}</div><div class="continue-row"><button class="primary">Continue →</button></div>`:'<div class="answer-line"><input class="typed-answer" aria-label="Sample answer" placeholder="Type in Spanish…"></div>'}</section>`;
function save(){try{localStorage.setItem(key,JSON.stringify(reviews));}catch{document.querySelector('#motion-setting').textContent='Review storage unavailable; copy the summary before leaving.';}drawList();}
function drawList(){let group='';document.querySelector('#review-list').innerHTML=cases.map(([id,g,title],i)=>{const label=g!==group?`<small>${g}</small>`:'';group=g;return label+`<button data-case="${id}" aria-current="${id===selected}">${String(i+1).padStart(2,'0')} · ${title} ${reviews[id]?.status==='approved'?'✓':reviews[id]?.status==='revise'?'↺':''}</button>`;}).join('');document.querySelector('#review-count').textContent=`${cases.filter(c=>['approved','revise'].includes(reviews[c[0]]?.status)).length} / ${cases.length} reviewed`;document.querySelector('#review-summary').value=cases.map(([id,,title],i)=>`${i+1}. ${title}: ${reviews[id]?.status||'pending'}${reviews[id]?.note?' — '+reviews[id].note:''}`).join('\n');}
function showReview(){const i=cases.findIndex(c=>c[0]===selected),c=cases[i];document.querySelector('#case-number').textContent=`${i+1} / ${cases.length} · ${c[1]}`;document.querySelector('#case-title').textContent=c[2];document.querySelector('#case-help').textContent=c[3];document.querySelector('#review-note').value=reviews[selected]?.note||'';document.querySelectorAll('[data-verdict]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.verdict===(reviews[selected]?.status||'pending'))));drawList();}
function swap(before,after){host.innerHTML=before;const snapshot=viewSnapshot(host);host.innerHTML=after;animateView(host,snapshot);}
function originalSoundControls(){return '<div class="entry-audio"><label><input type="checkbox" data-original-sound '+(entrySoundEnabled?'checked':'')+'> Sound</label><span>Original app sound · Replay to hear</span></div>';}
function bindOriginalMute(){host.querySelector('[data-original-sound]').onchange=e=>{entrySoundEnabled=e.target.checked;if(!entrySoundEnabled)stopOriginalSounds();};}
function mountSoundOptions(){
 if(['example','translation'].includes(selected)){host.querySelector('.entry-audio span').textContent='Tap · Replay to hear';return;}
 const ids=selected==='enter'?['felt']:['home','day'].includes(selected)?['felt-swoosh','felt']:['word','word-layout','question','stage'].includes(selected)?['light-swoosh','felt-swoosh']:null;
 const choices=ids?ids.map(entrySoundOption):entrySoundOptions;
 const options=document.createElement('div');options.className='entry-sound-options';options.setAttribute('role','group');options.setAttribute('aria-label','Sound options');options.innerHTML=choices.map((p,i)=>`<button class="plain" data-entry-option="${p.id}" aria-pressed="${p.id===entryOption}">${i+1}. ${p.name}</button>`).join('');host.querySelector('.entry-audio').after(options);const description=document.createElement('p');description.className='entry-sound-description';description.textContent=entrySoundOption(entryOption).description;options.after(description);options.onclick=e=>{const b=e.target.closest('[data-entry-option]');if(!b)return;entryOption=b.dataset.entryOption;chosenSounds[selected]=entryOption;entrySound.unlock();runSample(true);};
}
async function sample(replay=false){
 const run=++generation;cleanup();cleanup=()=>{};stopUIMotion();sound.stop();entrySound.stop();stopOriginalSounds();document.querySelectorAll('dialog').forEach(d=>d.remove());host.innerHTML='';
 const id=selected;entryOption=chosenSounds[id]||'felt';
 if(id==='enter'){
  host.innerHTML='<p class="hint">Loading sample…</p>';
  const loaded=await Promise.all([deck?Promise.resolve(deck):fetch('./data/deck.json').then(r=>r.json()),bank?Promise.resolve(bank):loadNotes()]);
  if(run!==generation)return;[deck,bank]=loaded;
  const data=restoreProgress(null,deck);data.flows[0]={...createFlow(),phase:'learn'};
  host.innerHTML='<div class="entry-audio"><label><input type="checkbox" data-entry-sound '+(entrySoundEnabled?'checked':'')+'> Sound</label><span>Choose a sound to replay</span></div><div class="entry-stage"><div class="entry-scene entry-out"></div><div class="entry-scene entry-in" hidden></div></div>';
  mountSoundOptions();
  const stage=host.querySelector('.entry-stage'),outgoing=host.querySelector('.entry-out'),incoming=host.querySelector('.entry-in');
  outgoing.innerHTML=renderRoadmap(data);
  outgoing.querySelector('.journey-return')?.remove();
  outgoing.querySelector('.trail').insertAdjacentHTML('beforebegin','<button class="primary entry-start">Enter lesson →</button>');
  const note=bank.notes.find(n=>n.word==='casa');
  const card=mountStudyCard(incoming,note,bank.concepts,{voice,speak:()=>{},heading:head,index:0,reference:false});
  host.querySelector('[data-entry-sound]').onchange=e=>{entrySoundEnabled=e.target.checked;if(!entrySoundEnabled)entrySound.stop();};
  let stop=()=>{},timer,started=false;
  const enter=()=>{if(started)return;started=true;const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;entrySound.play({reducedMotion,option:entryOption});stop=animateLessonEntry(stage,outgoing,incoming,{reducedMotion});};
  outgoing.querySelector('.entry-start').onclick=enter;
  outgoing.querySelectorAll('[data-node]').forEach(b=>b.onclick=enter);
  if(replay)timer=setTimeout(enter,450);
  cleanup=()=>{clearTimeout(timer);entrySound.stop();stop();card.destroy();};
  return;
 }
 if(id==='home'||id==='day'){
  const loaded=await Promise.all([deck?Promise.resolve(deck):fetch('./data/deck.json').then(r=>r.json()),bank?Promise.resolve(bank):loadNotes()]);
  if(run!==generation)return;[deck,bank]=loaded;
  const data=restoreProgress(null,deck);data.flows[0]={...createFlow(),phase:'learn'};
  host.innerHTML=`<div class="entry-audio"><label><input type="checkbox" data-entry-sound ${entrySoundEnabled?'checked':''}> Sound</label><span>Choose a sound to replay</span></div><div class="navigation-controls"></div><div class="entry-stage navigation-stage"><div class="entry-scene entry-out"></div><div class="entry-scene entry-in" hidden></div></div>`;
  const stage=host.querySelector('.entry-stage'),controls=host.querySelector('.navigation-controls');
  let stop=()=>{},card,timer,busy=false;
  host.querySelector('[data-entry-sound]').onchange=e=>{entrySoundEnabled=e.target.checked;if(!entrySoundEnabled)entrySound.stop();};
  mountSoundOptions();
  const roadmap=()=>{const el=document.createElement('div');el.innerHTML=renderRoadmap(data);el.querySelector('.journey-return')?.remove();if(id==='day')el.querySelector('.journey-heading')?.remove();return el.innerHTML;};
  const drawControls=()=>{
   controls.innerHTML=id==='home'?'<button class="plain" data-return>← Return to roadmap</button>':`<button class="plain" data-previous ${data.day===0?'disabled':''}>← Previous day</button><span aria-live="polite">Day ${data.day+1}</span><button class="plain" data-next ${data.day===29?'disabled':''}>Next day →</button>`;
   controls.querySelector('[data-return]')?.addEventListener('click',()=>move(-1));
   controls.querySelector('[data-previous]')?.addEventListener('click',()=>move(-1));
   controls.querySelector('[data-next]')?.addEventListener('click',()=>move(1));
  };
  const move=direction=>{
   if(id==='home'&&busy)return;
   stop();entrySound.stop();
   const outgoing=stage.querySelector('.entry-in:not([hidden])')||stage.querySelector('.entry-out');
   const incoming=document.createElement('div');incoming.className='entry-scene entry-in';
   [...stage.children].forEach(el=>{if(el!==outgoing)el.remove();});
   outgoing.className='entry-scene entry-out';stage.classList.remove('entry-settled');
   if(id==='day')data.day=Math.max(0,Math.min(29,data.day+direction));
   incoming.innerHTML=roadmap();stage.append(incoming);drawControls();
   if(id==='home'){busy=true;controls.querySelector('button').disabled=true;}
   const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
   entrySound.play({reducedMotion,option:entryOption,...(id==='day'?{timing:dayTiming}:{}),direction:id==='home'?-1:direction});
   stop=animateNavigationReview(stage,outgoing,incoming,{kind:id,direction,reducedMotion});
  };
  drawControls();
  if(id==='home')card=mountStudyCard(stage.querySelector('.entry-out'),bank.notes.find(n=>n.word==='casa'),bank.concepts,{voice,speak:()=>{},heading:head,index:0,reference:false});
  else stage.querySelector('.entry-out').innerHTML=roadmap();
  if(replay)timer=setTimeout(()=>move(id==='home'?-1:1),450);
  cleanup=()=>{clearTimeout(timer);stop();entrySound.stop();card?.destroy();};return;
 }
 if(['word','word-layout','question','stage','example','translation'].includes(id)){
  bank??=await loadNotes();if(run!==generation)return;
  const sampleHost=document.createElement('div');sampleHost.className='lesson-sample-host';
  host.innerHTML='<div class="entry-audio"><label><input type="checkbox" data-entry-sound '+(entrySoundEnabled?'checked':'')+'> Sound</label><span>Choose a sound to replay</span></div>';mountSoundOptions();host.append(sampleHost);
  if(host.querySelector('[data-entry-sound]'))host.querySelector('[data-entry-sound]').onchange=e=>{entrySoundEnabled=e.target.checked;if(!entrySoundEnabled){entrySound.stop();stopOriginalSounds();}};
  const dispose=mountLessonReview(sampleHost,id,bank,{voice,replay,onMotion:(kind,direction)=>{if(['example','translation'].includes(id)){originalCardSound.play('select');return;}entrySound.play({option:kind==='test-start'?'felt':entryOption,timing:lessonReviewTiming(kind),direction,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches});}});
  cleanup=()=>{entrySound.stop();stopOriginalSounds();dispose();};return;
 }
 if(id==='node'){
  deck??=await fetch('./data/deck.json').then(r=>r.json());if(run!==generation)return;
  const data=restoreProgress(null,deck);data.flows[0]={...createFlow(),phase:'learn'};
  host.innerHTML=originalSoundControls()+'<div data-original-stage></div>';bindOriginalMute();
  const dispose=mountLessonDetailReview(host.querySelector('[data-original-stage]'),data,{replay,onOpen:()=>originalCardSound.play('select')});
  cleanup=()=>{dispose();stopOriginalSounds();};return;
 }
 if(['controls','road-controls','disclosure'].includes(id)){
  if(id==='road-controls'){deck??=await fetch('./data/deck.json').then(r=>r.json());if(run!==generation)return;}
  host.innerHTML='<div class="entry-audio"><label><input type="checkbox" data-control-sound '+(entrySoundEnabled?'checked':'')+'> Sound</label></div><div class="entry-sound-options" role="group" aria-label="Sound options"></div><div class="control-proposal"></div>';
  const stage=host.querySelector('.control-proposal'),options=host.querySelector('.entry-sound-options');
  let option='tap';
  const drawOptions=()=>{options.innerHTML=[['tap','Tap']].map(([value,label])=>`<button class="plain" data-control-option="${value}" aria-pressed="${option===value}">${label}</button>`).join('');};drawOptions();
  host.querySelector('[data-control-sound]').onchange=e=>{entrySoundEnabled=e.target.checked;if(!entrySoundEnabled){entrySound.stop();stopOriginalSounds();}};
  if(id==='controls')stage.innerHTML='<div class="demo-actions"><button class="primary">Continue →</button><button class="secondary">Show answer</button><button class="plain">More info</button></div><button class="choice">A · house</button><div class="answer-line"><input class="typed-answer" aria-label="Sample input" placeholder="Click or Tab here"></div>';
  if(id==='disclosure')stage.innerHTML='<details class="more control-details"><summary>Usage notes</summary><div class="control-fold"><p>Use casa for a house or home.</p><p>Voy a casa. — I am going home.</p></div></details>';
  if(id==='road-controls'){const data=restoreProgress(null,deck);data.flows[0]={...createFlow(),phase:'learn'};stage.innerHTML=renderRoadmap(data);stage.onclick=e=>{const b=e.target.closest('button');if(!b)return;stage.querySelectorAll('[data-node],[data-day]').forEach(node=>node.setAttribute('aria-pressed',String(node===b)));};}
  const play=kind=>{if(!entrySoundEnabled)return;if(option==='tap'){originalCardSound.play('select');return;}const duration=kind==='press'?.32:kind==='close'?.32:.48;entrySound.play({option,direction:kind==='close'?-1:1,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,timing:{exit:.1,slideDelay:.015,slide:duration,contentDelay:.02,contentStep:.02,content:.15}});};
  let dispose=mountControlReview(stage,{disclosure:id==='disclosure',onSound:play,replay});
  options.onclick=e=>{const b=e.target.closest('[data-control-option]');if(!b)return;chosenSounds[id]=b.dataset.controlOption;entrySound.unlock();runSample(true);};
  cleanup=()=>{dispose();entrySound.stop();stopOriginalSounds();stage.onclick=null;};return;
 }
 if(id==='correct'||id==='incorrect'){
  bank??=await loadNotes();if(run!==generation)return;
  host.innerHTML=originalSoundControls()+'<div class="lesson-sample-host"></div>';bindOriginalMute();
  const dispose=mountLessonReview(host.querySelector('.lesson-sample-host'),id,bank,{voice,replay,onMotion:kind=>{
   if(kind==='correct'||kind==='incorrect')originalAnswerSound.play({correct:kind==='correct',text:'casa',locale:'es-ES',label:'Spanish',enabled:entrySoundEnabled&&!document.hidden});
   else originalAnswerSound.stop();
  }});
  cleanup=()=>{dispose();stopOriginalSounds();};return;
 }
 if(['path-batch','path-set'].includes(id)){
  deck??=await fetch('./data/deck.json').then(r=>r.json());if(run!==generation)return;
  const data=restoreProgress(null,deck);data.flows[0]={...createFlow(),phase:'learn'};
  if(id.startsWith('path-')){const before=pathSnapshot(data);data.flows[0]={...createFlow(),phase:id==='path-set'?'done':'complete',batch:id==='path-set'?4:0};const change=pathChange(before,data);host.innerHTML=renderRoadmap(data);cleanup=animatePathProgress(host,change,{scroll:false,onComplete:()=>{if(id==='path-set'&&change.nextKey&&run===generation){host.innerHTML=renderRoadmap(data,{selectedNode:change.nextKey});}}});return;}

 }
 if(['forms','magnify','guide'].includes(id)){
  bank??=await loadNotes();if(run!==generation)return;const note=bank.notes.find(n=>n.word==='ser');
  const card=mountStudyCard(host,note,bank.concepts,{voice,speak:()=>{},heading:head,index:0,reference:true});cleanup=()=>card.destroy();
  if(id==='guide'){const b=document.createElement('button');b.className='secondary';b.textContent='Open verb guide';b.onclick=()=>openVerbGuide(note);host.prepend(b);}return;
 }
 if(['batch','set','day-reward'].includes(id)){
  const kind=id==='day-reward'?'day':id;
  host.innerHTML='<label class="hint"><input type="checkbox" data-sound> Sound</label>'+renderCompletion({reward:kind,label:kind==='day'?'Day 1':kind==='set'?'Set 1':'Batch 1',title:kind==='day'?'Day complete.':kind==='set'?'Set complete.':'Ten words stronger.',note:'Sample completion',count:kind==='batch'?10:50,unit:'words',score:'90% first try',elapsed:222000,progress:{complete:kind==='batch'?1:5,recognition:kind==='set'}},'<button class="primary" data-reward-replay>Replay reward</button>');
  const play=()=>sound.celebrate(host,kind);host.querySelector('[data-reward-replay]').onclick=play;play();return;
 }
 if(id.startsWith('dialog-')){
  const title=cases.find(c=>c[0]===id)[2];host.innerHTML='<button class="secondary" data-open>Open again</button>';
  const open=()=>{const d=document.createElement('dialog');d.className='review-modal';d.setAttribute('aria-label',title);d.innerHTML=`<button class="plain" style="float:right" aria-label="Close sample">×</button><h2>${title}</h2><p>Sample content for reviewing entrance and exit.</p><input aria-label="Sample field" placeholder="Try keyboard focus"><p class="hint">Close with × or Escape.</p>`;document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.addEventListener('close',()=>removeAfterExit(d),{once:true});d.showModal();};host.querySelector('[data-open]').onclick=open;open();return;
 }
 if(id==='popover'){host.innerHTML='<button class="secondary" popovertarget="review-popover">Open explanation</button><div id="review-popover" class="demo-tip" popover>Use <strong>ser</strong> for identity and characteristics.</div>';return;}


 if(id==='still'){const html=word();swap(html,html);}
}
document.querySelector('#review-list').onclick=e=>{const b=e.target.closest('[data-case]');if(b){selected=b.dataset.case;history.replaceState(null,'','#'+selected);showReview();runSample();}};
document.querySelector('#replay').onclick=()=>{entrySound.unlock();runSample(true);};
document.querySelector('#next-case').onclick=()=>{selected=cases[(cases.findIndex(c=>c[0]===selected)+1)%cases.length][0];history.replaceState(null,'','#'+selected);showReview();runSample();};
document.querySelectorAll('[data-verdict]').forEach(b=>b.onclick=()=>{reviews[selected]={...reviews[selected],status:b.dataset.verdict};save();showReview();});
document.querySelector('#review-note').oninput=e=>{reviews[selected]={...reviews[selected],note:e.target.value};save();};
const preference=matchMedia('(prefers-reduced-motion: reduce)');function motionLabel(){document.querySelector('#motion-setting').textContent=preference.matches?'Reduced motion is on in your system; samples respect it.':'Normal motion · samples use the app’s shared CSS and motion functions.';}preference.addEventListener('change',motionLabel);motionLabel();
window.addEventListener('pagehide',()=>{cleanup();sound.stop();entrySound.stop();stopOriginalSounds();stopUIMotion();});
function runSample(replay=false){sample(replay).catch(e=>{host.textContent='Could not load this sample. Use Replay to retry.';console.error(e);});}
showReview();runSample();
