import {rewardTiming as beat} from './reward-timing.js';
import {roadmapModel,lessonDetails} from './roadmap.js';

// A transient presentation snapshot. Never stored in course/account progress.
export function pathSnapshot(data){
 const m=roadmapModel(data);
 return {day:m.day,nodes:m.nodes.map(n=>({key:n.key,done:n.done,batches:n.key.startsWith('set-')?lessonDetails(data,n).complete:null})),completedSets:m.completedSets,completedDays:m.days.filter(d=>d.done).length,dayDone:m.days[m.day].done};
}
export function pathChange(before,data){
 const after=pathSnapshot(data);
 if(before.day!==after.day)return null;
 const key=data.activeExam||`set-${data.set}`,old=before.nodes.find(n=>n.key===key),node=after.nodes.find(n=>n.key===key);
 if(!old||!node)return null;
 const newlyDone=!old.done&&node.done,batchAdded=node.batches!==null&&node.batches>old.batches;
 if(!newlyDone&&!batchAdded)return null;
 const m=roadmapModel(data),active=m.active;
 return {day:after.day,key,kind:newlyDone?'node':'batch',batches:node.batches,before,after,nextKey:active.done?null:active.key,
  announcement:newlyDone?`${m.nodes.find(n=>n.key===key).title} complete.${active.done?'':` Next: ${active.title}.`}`:`${node.batches} of 5 batches complete. ${node.batches===5?'Recognition test next.':'Continue with the next batch.'}`};
}

export function animatePathProgress(host,change,{scroll=true,onComplete=()=>{},reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 const node=host.querySelector(`[data-node="${change.key}"]`);
 if(!node)return ()=>{};
 const animations=[],temporary=[];
 let cancelled=false,interrupted=false;
 const interrupt=()=>{interrupted=true;};
 const events=['pointerdown','keydown','wheel','visibilitychange'];
 if(onComplete)events.forEach(type=>host.ownerDocument?.addEventListener(type,interrupt,{once:true,passive:true}));
 const stopListening=()=>events.forEach(type=>host.ownerDocument?.removeEventListener(type,interrupt));
 const finished=()=>{stopListening();if(!cancelled&&!interrupted)onComplete();};
 const animate=(el,frames,options={})=>{if(el&&!reducedMotion)animations.push(el.animate(frames,{duration:550,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards',...options}));};
 const status=document.createElement('span');status.className='sr-only';status.setAttribute('role','status');status.textContent=change.announcement;host.append(status);temporary.push(status);
 if(scroll)node.scrollIntoView({block:'center',behavior:'instant'});
 if(reducedMotion){Promise.resolve().then(finished);return ()=>{cancelled=true;stopListening();temporary.forEach(el=>el.remove());};}
 const stop=node.closest('.trail-stop');
 // A small reward token lands on the real node, without moving the path layout.
 const token=document.createElement('span');token.className='path-reward-token';token.setAttribute('aria-hidden','true');token.textContent='✓';stop.append(token);temporary.push(token);
 animate(token,[{opacity:0,transform:'translate(-50%,-130px) scale(.45) rotate(-25deg)'},{opacity:1,transform:'translate(-50%,-85px) scale(1.1) rotate(10deg)',offset:.3},{opacity:1,transform:'translate(-50%,0) scale(.75) rotate(0)',offset:.7},{opacity:0,transform:'translate(-50%,4px) scale(.3)'}],{duration:550,easing:'cubic-bezier(.4,0,.3,1)'});

 if(change.kind==='node'){
  animate(node.querySelector('.node-face'),[{transform:'scale(.86)'},{transform:'scale(1.12)',offset:.55},{transform:'scale(1)'}],{delay:beat.pathImpact*1000,duration:650});
  animate(node.querySelector('.node-face svg'),[{opacity:0,transform:'scale(.4) rotate(-25deg)'},{opacity:1,transform:'scale(1.2)',offset:.65},{opacity:1,transform:'scale(1)'}],{delay:beat.pathImpact*1000+60,duration:600});
  const check=node.querySelector('.node-face path');
  if(check){const length=check.getTotalLength();animate(check,[{strokeDasharray:`${length}`,strokeDashoffset:`${length}`},{strokeDasharray:`${length}`,strokeDashoffset:'0'}],{delay:beat.pathImpact*1000+80,duration:420});}
  animate(node.querySelector('.node-spark'),[{opacity:0,transform:'scale(0) rotate(-80deg)'},{opacity:1,transform:'scale(1.5) rotate(15deg)',offset:.65},{opacity:1,transform:'scale(1) rotate(0)'}],{delay:beat.pathImpact*1000+100,duration:650});
 }else{
  const marker=stop.querySelectorAll('.node-batches span')[change.batches-1];
  animate(marker,[{background:'#e3e9df',transform:'scaleX(.4)'},{background:'#48a984',transform:'scale(1.35)',offset:.6},{background:'#48a984',transform:'scale(1)'}],{delay:beat.pathImpact*1000,duration:700});
  animate(node.querySelector('.node-face'),[{transform:'scale(1)'},{transform:'scale(1.08)',offset:.5},{transform:'scale(1)'}],{delay:beat.pathImpact*1000,duration:500});
 }
 const from=change.before.nodes.filter(n=>n.done).length,to=change.after.nodes.filter(n=>n.done).length,total=change.after.nodes.length;
 if(to>from){
  animate(host.querySelector('.day-progress-ring'),[{'--progress':`${from/total*100}%`},{'--progress':`${to/total*100}%`}],{delay:beat.pathTrace*1000,duration:850});
  animate(host.querySelector('.day-progress-ring>span'),[{opacity:.35,transform:'scale(.85)'},{opacity:1,transform:'scale(1)'}],{delay:beat.pathTrace*1000+100});
 }
 if(change.after.completedSets>change.before.completedSets){
  animate(host.querySelector('.course-distance-track span'),[{width:`${change.before.completedSets/30*100}%`},{width:`${change.after.completedSets/30*100}%`}],{delay:beat.pathTrace*1000,duration:850});
  animate(host.querySelector('.course-distance strong'),[{color:'#48a984',transform:'scale(1.25)'},{color:'#3f5840',transform:'scale(1)'}],{delay:beat.pathTrace*1000+50});
 }
 if(!change.before.dayDone&&change.after.dayDone)animate(host.querySelector(`[data-day="${change.day}"]`),[{transform:'scale(.85)'},{transform:'scale(1.14)',offset:.6},{transform:'scale(1)'}],{delay:650,duration:600});
 const next=change.nextKey&&host.querySelector(`[data-node="${change.nextKey}"]`);
 if(next){
  const nextStop=next.closest('.trail-stop');
  if(next!==node){
   // Trace only forward along the actual path; freely skipped nodes remain uncompleted.
   const stops=[...host.querySelectorAll('.trail-stop')],a=stops.indexOf(stop),b=stops.indexOf(nextStop);
   if(b>a){
    const point=s=>[parseFloat(s.style.getPropertyValue('--node-x'))*4,parseFloat(s.style.getPropertyValue('--node-y'))];
    let [x,y]=point(stop),d=`M${x} ${y}`;
    for(let i=a+1;i<=b;i++){const [nx,ny]=point(stops[i]);d+=` C${x} ${y+90} ${nx} ${ny-90} ${nx} ${ny}`;x=nx;y=ny;}
    const line=document.createElementNS('http://www.w3.org/2000/svg','path');line.setAttribute('d',d);line.setAttribute('pathLength','1');line.classList.add('path-progress-trace');host.querySelector('.trail-line').append(line);temporary.push(line);
    animate(line,[{strokeDashoffset:'1',opacity:0},{strokeDashoffset:'1',opacity:.8,offset:.1},{strokeDashoffset:'0',opacity:.8,offset:.75},{strokeDashoffset:'0',opacity:0}],{delay:beat.pathTrace*1000,duration:1200});
   }
   animate(next.querySelector('.node-face'),[{transform:'scale(.94)'},{transform:'scale(1.12)',offset:.55},{transform:'scale(1)'}],{delay:beat.pathNext*1000,duration:600});
  }
  animate(nextStop.querySelector('.trail-callout'),[{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{delay:next===node?1100:beat.pathNext*1000+50,duration:450});
 }
 const cleanup=()=>{cancelled=true;stopListening();animations.forEach(a=>a.cancel());temporary.forEach(el=>el.remove());};
 // No timer, state write, navigation or mandatory wait: interactions can cancel at once.
 Promise.allSettled(animations.map(a=>a.finished)).then(()=>{temporary.filter(el=>el!==status).forEach(el=>el.remove());finished();});
 return cleanup;
}
