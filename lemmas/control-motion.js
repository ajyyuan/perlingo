// Shared press and disclosure motion; native actions remain with the caller.
export function mountControlMotion(root,{disclosure=false,controls=true,onSound=()=>{},replay=false}={}){
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),active=new Map(),pressed=new Set();let timer;
 const animate=(el,frames,options)=>{active.get(el)?.cancel();if(motion.matches||document.hidden)return;const a=el.animate(frames,options);active.set(el,a);a.finished.catch(()=>{}).finally(()=>{if(active.get(el)===a)active.delete(el);});};
 const release=el=>animate(el,[{scale:'.94 1.02',translate:'0 2px'},{scale:'1.045 .97',translate:'0 -2px',offset:.45},{scale:'1',translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
 const target=e=>controls?e.target.closest('button:not(:disabled)'):null;
 const down=e=>{const el=target(e);if(el){pressed.add(el);animate(el,[{scale:'1',translate:'0 0'},{scale:'.94 1.02',translate:'0 2px'}],{duration:100,fill:'forwards'});}};
 const up=e=>{const el=target(e);if(el&&pressed.delete(el))release(el);};
 const click=e=>{const el=target(e);if(el){release(el);onSound('press',el);}};
 const keydown=e=>{if(!e.repeat&&['Enter',' '].includes(e.key))down(e);};
 const keyup=e=>{if(['Enter',' '].includes(e.key))up(e);};
 root.addEventListener('pointerdown',down);root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);root.addEventListener('pointerout',up);root.addEventListener('click',click);root.addEventListener('keydown',keydown);root.addEventListener('keyup',keyup);
 let details,summary,panel,desired=false;
 const fold=e=>{
  e?.preventDefault();desired=!desired;
  const from=panel.getBoundingClientRect().height;active.get(panel)?.cancel();details.open=true;
  const to=desired?panel.scrollHeight:0;
  onSound(desired?'open':'close',summary);
  if(motion.matches||document.hidden){details.open=desired;return;}
  const a=panel.animate([{height:from+'px',opacity:desired?.4:1,translate:desired?'0 -10px':'0 0'},{height:to+'px',opacity:desired?1:0,translate:desired?'0 0':'0 -8px'}],{duration:desired?480:320,easing:'cubic-bezier(.22,1,.36,1)'});
  active.set(panel,a);a.finished.then(()=>{if(active.get(panel)===a){details.open=desired;active.delete(panel);}}).catch(()=>{});
 };
 if(disclosure){details=root.querySelector('details');desired=details.open;summary=details.querySelector('summary');panel=details.querySelector('.control-fold');summary.addEventListener('click',fold);}
 const settle=()=>{pressed.clear();for(const a of active.values())a.cancel();active.clear();if(details)details.open=desired;};
 const hidden=()=>{if(document.hidden)settle();};motion.addEventListener('change',settle);document.addEventListener('visibilitychange',hidden);
 if(replay)timer=setTimeout(()=>{if(disclosure)fold();else root.querySelector('button')?.click();},350);
 return ()=>{clearTimeout(timer);settle();summary?.removeEventListener('click',fold);motion.removeEventListener('change',settle);document.removeEventListener('visibilitychange',hidden);for(const [type,fn] of [['pointerdown',down],['pointerup',up],['pointercancel',up],['pointerout',up],['click',click],['keydown',keydown],['keyup',keyup]])root.removeEventListener(type,fn);};
}
