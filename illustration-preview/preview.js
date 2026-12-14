import {loadNotes} from '/lemmas/notes-library.js';
import {mountStudyCard} from '/lemmas/study-card.js';
import {createLemmaVoice} from '/lemmas/pronunciation.js';
import {bindCardPreview} from '/lemmas/card-preview.js';

const samples = [
  ['corpes:llevar:V','llevar'],
  ['corpes:casa:N','casa'],
  ['corpes:abrir:V','abrir'],
  ['corpes:café:N','cafe'],
  ['corpes:ir:V','ir']
];
const root = document.querySelector('#app');
const toggle = document.querySelector('#art');
const voice = createLemmaVoice();
const {notes,concepts} = await loadNotes();
bindCardPreview({notes,concepts,voice});
let card, index = 0, illustrated = true;

function updateArt(){
  const overview = root.querySelector('.word-overview');
  overview.querySelector('img')?.remove();
  toggle.textContent = illustrated ? 'Hide art' : 'Show art';
  if(!illustrated) return;
  const image = new Image();
  image.alt = '';
  image.src = './'+samples[index][1]+'.png';
  overview.append(image);
}

function render(){
  card?.destroy();
  const note = notes.find(n=>n.id===samples[index][0]);
  card = mountStudyCard(root,note,concepts,{voice,heading:'',index});
  document.querySelector('#position').textContent = (index+1)+' / '+samples.length;
  if(index===samples.length-1) root.querySelector('[data-action="forward"]').textContent='Start over ↻';
  updateArt();
}

function move(step){
  if(index+step<0) return;
  index = (index+step)%samples.length;
  render();
  root.querySelector('[data-action="forward"]').focus({preventScroll:true});
}

toggle.onclick = ()=>{illustrated=!illustrated;updateArt();};
root.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if(!button) return;
  if(button.dataset.speak) voice.speak(button.dataset.speak,'es-ES','Spanish',()=>{});
  switch(button.dataset.action){
    case 'notes': card.openNotes(); break;
    case 'previous': move(-1); break;
    case 'forward': move(1); break;
  }
});
document.addEventListener('keydown',event=>{
  if(event.defaultPrevented || event.metaKey || event.altKey || event.ctrlKey || document.querySelector('dialog[open]')) return;
  if(event.key==='ArrowRight' || event.key==='ArrowLeft'){
    event.preventDefault();
    move(event.key==='ArrowRight'?1:-1);
  }
});
render();
