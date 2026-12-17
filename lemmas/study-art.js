import {courseScenes} from './study-art-data.js';

// Match the example's sense by course ID. Homographs and other cards stay independent.
const scenes = new Map([
  ...courseScenes,
  ['el:T','specific'], ['de:P','origin'], ['y:C','both'], ['en:P','home'],
  ['a:P','destination'], ['un:T','book'], ['ser:V','kind'], ['se:L','wash'],
  ['con:P','walk'], ['no:R','confused'], ['por:P','park'], ['para:P','study'],
  ['este:D','near'], ['como:C','rain'], ['estar:V','home'], ['tener:V','time'],
  ['ir:V','market'], ['le:L','give'], ['hacer:V','cook'], ['poder:V','door'],
  ['ese:D','far'], ['todo:Q','week'], ['o:C','either'], ['él:L','man'],
  ['otro:Q','another'], ['decir:V','say'], ['año:N','year'], ['haber:V','finish'],
  ['si:C','rain'], ['mío:X','mine'], ['dar:V','answer'], ['ver:V','watch'], ['sobre:P','music'],
  ['cuando:R','when'], ['entre:P','secret'], ['también:R','together'], ['ya:R','finish'],
  ['uno:M','one'], ['sin:P','sugar'], ['muy:R','very'], ['desde:P','since']
].map(([key,scene])=>['corpes:'+key,scene]));

export function studyArt(id){
  const scene=scenes.get(id);
  if(!scene) return '';
  const wide=id.split(':')[1].length>=8?' art-wide':'';
  if(Array.isArray(scene)){
    const [sheet,slot,calendar]=scene;
    const marks=calendar ? `<span class="calendar-mark">${calendar}</span>` : '';
    return `<span class="study-art art-sheet${wide}" aria-hidden="true" style="--column:${slot%4};--row:${Math.floor(slot/4)}"><img src="/lemmas/illustrations/sheets/${sheet}.webp" width="1024" height="1024" alt="">${marks}</span>`;
  }
  const image=name=>`<img src="/lemmas/illustrations/${name}.webp" alt="" width="400" height="400">`;
  let content;
  if(scene==='both'||scene==='either'){
    content=image('tea')+'<span>'+(scene==='both'?'+':'/')+'</span>'+image('coffee');
  }else if(scene==='since'){
    content=image('house')+'<span>2020 ⟶</span>';
  }else{
    content=image(scene);
  }
  return `<span class="study-art art-${scene}${wide}" aria-hidden="true">${content}</span>`;
}

export function bindArtFallback(root,signal){
 for(const image of root.querySelectorAll('.study-art img')){
  image.addEventListener('error',()=>image.closest('.study-art')?.remove(),{once:true,signal});
 }
}

// Group only the question and its cue. Keep the cloze sentence and answer controls full width.
export function mountQuestionArt(root,id){
 const art=studyArt(id);
 if(!art)return;
 const prompt=root.querySelector('.quiz .word, .quiz .context-translation');
 const cue=prompt.nextElementSibling;
 const group=document.createElement('div');
 group.className='illustrated-prompt';
 const copy=document.createElement('div');
 prompt.replaceWith(group);
 copy.append(prompt);
 if(cue?.matches('.test-cue'))copy.append(cue);
 group.append(copy);
 group.insertAdjacentHTML('beforeend',art);
 bindArtFallback(group);
}
