import {removeAfterExit} from './ui-motion.js';
import {bindSentenceInteractions} from './sentence-interactions.js';
import {mountStudyCard} from './study-card.js';
import {keyboardCommand} from './keyboard.js';
export function bindLookupAudioShortcuts(dialog){
 dialog.addEventListener('keydown',e=>{
  if(e.target.closest('dialog')!==dialog||dialog.ownerDocument.querySelector('#chunk-help:popover-open'))return;
  const editing=Boolean(e.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'));
  const command=keyboardCommand(e,{learning:true,editing});
  const selector=command==='pronounce'?'.word-overview h1 [data-speak]':command==='sentence'?'.lesson-uses .sentence-audio':command==='notes'?'[data-action="notes"]':null;
  const button=selector&&dialog.querySelector(selector);
  if(button){e.preventDefault();e.stopPropagation();button.click();}
 });
}
export function bindCardPreview({notes,concepts,voice,onOpen=()=>{}}){
 bindSentenceInteractions();
 const byId=new Map(notes.map(n=>[n.id,n]));
 document.addEventListener('click',e=>{
  const link=e.target.closest('[data-lemma-card]');if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const note=byId.get(link.dataset.lemmaCard);if(!note)return;e.preventDefault();
  // A lookup never changes the course's selected set, test, score or saved position.
  const anchor=link.closest('.quick-word')?.querySelector('button')||document.querySelector('[aria-controls="chunk-help"][aria-expanded="true"]')||link;
  // Keep the originating card and comparison mounted beneath this modal.
  onOpen();voice.stop();const dialog=document.createElement('dialog');dialog.className='lemma-card-preview';dialog.setAttribute('aria-label',`${note.word} · course card`);
  dialog.innerHTML='<button class="plain preview-close" aria-label="Close course card">×</button><div class="preview-content"></div>';
  document.body.append(dialog);
  const card=mountStudyCard(dialog.querySelector('.preview-content'),note,concepts,{voice,heading:'',index:0,reference:true,illustrated:true});
  bindLookupAudioShortcuts(dialog);
  dialog.querySelector('.preview-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{voice.stop();removeAfterExit(dialog,()=>card.destroy());if(anchor?.isConnected)anchor.focus({preventScroll:true});},{once:true});
  dialog.addEventListener('click',event=>{const b=event.target.closest('[data-speak]');if(b&&!b.closest('.word-note'))voice.speak(b.dataset.speak,'es-ES','Spanish',()=>{});if(event.target.closest('[data-action="notes"]'))card.openNotes();});
  dialog.showModal();dialog.querySelector('.preview-close').focus();
 });
}
