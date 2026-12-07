import {rewardTiming as beat} from './reward-timing.js';
export function animateCompletion(host,{reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false}={}){
 const body=host.querySelector('.concept-body');if(!body||reducedMotion)return ()=>{};
 const animations=[],restores=[];
 const animate=(el,frames,{delay=0,duration=.5,...options}={})=>{if(el)animations.push(el.animate(frames,{delay:delay*1000,duration:duration*1000,easing:'cubic-bezier(.18,.8,.25,1)',fill:'backwards',...options}));};
 const day=body.dataset?.reward==='day';
 if(day){
  body.querySelectorAll('.day-laurel').forEach((el,i)=>animate(el,[{opacity:0,translate:`${i?'-':'+'}18px 20px`,scale:'.65'},{opacity:1,translate:'0 -3px',scale:'1.04',offset:.7},{opacity:1,translate:'0 0',scale:'1'}],{delay:beat.batch+i*.08,duration:.65}));
  animate(body.querySelector('.day-crown'),[{opacity:0,transform:'translateY(15px) scale(.15) rotate(-45deg)'},{opacity:1,transform:'translateY(-5px) scale(1.3) rotate(12deg)',offset:.65},{opacity:1,transform:'none'}],{delay:beat.dayFinale,duration:.6});
  body.querySelectorAll('.day-glint').forEach((el,i)=>{const angle=(i/6)*Math.PI*2,x=Math.cos(angle)*105,y=Math.sin(angle)*74;animate(el,[{opacity:0,transform:`translate(${x*.6}px,${y*.6}px) scale(0)`},{opacity:1,transform:`translate(${x}px,${y}px) scale(1.1)`,offset:.45},{opacity:0,transform:`translate(${x*1.12}px,${y*1.12}px) scale(.2)`}],{delay:beat.dayFinale+i*.025,duration:.7});});
 }
 const rise=[{opacity:0,transform:'translateY(18px) scale(.94)'},{opacity:1,transform:'translateY(-3px) scale(1.015)',offset:.72},{opacity:1,transform:'none'}];
 animate(body.querySelector('.completion-mark'),[
  {opacity:0,transform:'translateY(30px) scale(.45) rotate(-24deg)'},
  {opacity:1,transform:'translateY(10px) scale(.8, .72) rotate(-16deg)',offset:.12},
  {transform:'translateY(-24px) scale(1.14,1.2) rotate(8deg)',offset:.24},
  {transform:'translateY(6px) scale(1.12,.86) rotate(-3deg)',offset:beat.impact/.82},
  {transform:'translateY(-5px) scale(.97,1.05) rotate(2deg)',offset:.67},
  {transform:'none'}],{duration:.82});
 animate(body.querySelector('.medal-shadow'),[{opacity:0,transform:'scale(.35)'},{opacity:.6,transform:'scale(1.2)',offset:.58},{opacity:.28,transform:'scale(1)'}],{duration:.82});
 animate(body.querySelector('.completion-mark svg'),[{opacity:0,transform:'scale(.2) rotate(-35deg)'},{opacity:1,transform:'scale(1.15) rotate(8deg)',offset:.65},{transform:'none'}],{delay:beat.impact,duration:.5});
 animate(body.querySelector('.medal-sheen'),[{transform:'translateX(-180%) rotate(-25deg)'},{transform:'translateX(240%) rotate(-25deg)'}],{delay:.66,duration:.65});
 animate(body.querySelector('.completion-halo'),[{opacity:0,transform:'scale(.45)'},{opacity:.8,offset:.3},{opacity:0,transform:'scale(1.55)'}],{delay:beat.impact,duration:.9});
 body.querySelectorAll('.completion-spark').forEach((el,i)=>{
  const angle=i*Math.PI/6,reach=78+(i%3)*18,x=Math.cos(angle)*reach,y=Math.sin(angle)*reach;
  animate(el,[{opacity:0,transform:'translate(0,0) scale(.2)'},{opacity:1,offset:.08},{opacity:1,transform:`translate(${x}px,${y-22}px) rotate(${i*41}deg)`,offset:.55},{opacity:0,transform:`translate(${x*1.12}px,${y+35}px) rotate(${i*73}deg) scale(.4)`}],{delay:beat.impact+i*.009,duration:.95});
 });
 animate(body.querySelector('.completion-eyebrow'),rise,{delay:.35});
 animate(body.querySelector('h1'),rise,{delay:beat.title,duration:.55});
 animate(body.querySelector('.completion-copy'),rise,{delay:.55});
 body.querySelectorAll('.completion-stats>div').forEach((el,i)=>{
  const delay=i?beat.score:beat.words;animate(el,rise,{delay,duration:.5});
  const strong=el.querySelector('strong'),text=strong?.textContent||'',match=text.match(/^(\d+)(.*)$/);if(!match||Number(match[1])===0)return;
  // A visual number reel; assistive technology receives the final score once.
  const value=Number(match[1]),suffix=match[2],label=document.createElement('span'),window=document.createElement('span'),reel=document.createElement('span');
  label.className='sr-only';label.textContent=text;window.className='reward-number-window';window.setAttribute('aria-hidden','true');reel.className='reward-number-reel';
  const values=[0,...Array.from({length:7},(_,j)=>Math.round(value*(1-(1-(j+1)/8)**2))),value];
  for(const n of values){const row=document.createElement('span');row.textContent=`${n}${suffix}`;reel.append(row);}window.append(reel);strong.replaceChildren(label,window);
  reel.style.transform=`translateY(-${(values.length-1)*100/values.length}%)`;
  animate(reel,[{transform:'translateY(0)'},{transform:reel.style.transform}],{delay,duration:.6,easing:'cubic-bezier(.12,.7,.2,1)'});
  restores.push(()=>{strong.textContent=text;});
 });
 body.querySelectorAll('.completion-batches span').forEach((el,i)=>animate(el,rise,{delay:1.1+i*.055,duration:.35}));
 animate(body.querySelector('.just-completed'),[{transform:'scale(.8)'},{transform:'translateY(-8px) scale(1.2)',offset:.5},{transform:'none'}],{delay:beat.batch,duration:.55});
 let cancelled=false;const finish=()=>{if(!cancelled){restores.splice(0).forEach(fn=>fn());}};
 Promise.allSettled(animations.map(a=>a.finished)).then(finish);
 return ()=>{cancelled=true;animations.forEach(a=>a.cancel());restores.splice(0).forEach(fn=>fn());};
}
