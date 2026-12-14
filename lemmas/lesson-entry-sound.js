import {entrySoundOption} from './lesson-entry-sound-options.js';
import {entryTiming as beat,entryEase,entryTravel} from './lesson-entry-timing.js';
// Continuous motion-shaped sound: travel breath, elastic body and overlapping content wisps.
export function createLessonEntrySound({enabled=()=>true,AudioContext=globalThis.AudioContext||globalThis.webkitAudioContext,now=()=>performance.now()}={}){
 let context,generation=0;const voices=new Set();
 function stop(){generation++;for(const v of voices){v.source.onended=null;try{v.source.stop();}catch{}v.nodes.forEach(n=>n.disconnect());}voices.clear();}
 function unlock(){if(!enabled()||!AudioContext)return;try{context??=new AudioContext();return Promise.resolve(context.resume()).catch(()=>{});}catch{}}
 function play({reducedMotion=false,option='silk',timing=beat,direction=1}={}){
  const profile=entrySoundOption(option);
  stop();if(!enabled()||!AudioContext||reducedMotion)return;
  const started=now(),id=generation;
  Promise.resolve(unlock()).then(()=>{
   const elapsed=(now()-started)/1000;
   if(id!==generation||!enabled()||context?.state!=='running'||elapsed>.2)return;
   const duration=profile.swooshOnly?timing.slideDelay+timing.slide+.06:timing.contentDelay+4*timing.contentStep+timing.content+Math.max(.18,profile.tail)+.04;
   const start=context.currentTime,remaining=duration-elapsed;if(remaining<=0)return;
   const automate=(param,fn)=>{
    const curve=Float32Array.from({length:192},(_,i)=>fn(elapsed+i/191*remaining));
    param.setValueCurveAtTime(curve,start,remaining);
   };
   const track=(source,nodes)=>{const v={source,nodes};voices.add(v);source.onended=()=>{nodes.forEach(n=>n.disconnect());voices.delete(v);};source.start(start);source.stop(start+remaining+.02);};
   const taper=(t,end)=>Math.max(0,Math.min(1,t/.035,(end-t)/.12));
   const velocity=(fn,t)=>Math.abs(fn(t+.005)-fn(t-.005))/.01;
   const slide=t=>entryTravel((t-timing.slideDelay)/timing.slide);
   const speed=t=>Math.min(1,velocity(slide,t)/5);
   // One continuous bed: breath tracks screen travel, then relaxes through the overshoot.
   const noise=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
   const buffer=context.createBuffer(1,Math.ceil(context.sampleRate*duration),context.sampleRate),samples=buffer.getChannelData(0);
   let smooth=0;for(let i=0;i<samples.length;i++){smooth=profile.smooth*smooth+(1-profile.smooth)*(Math.random()*2-1);samples[i]=smooth;}
   noise.buffer=buffer;filter.type=profile.filter;filter.Q.value=profile.q;
   automate(filter.frequency,t=>profile.cutoff+profile.range*speed(t)+350*Math.sin(Math.min(1,t/timing.exit)*Math.PI));
   automate(gain.gain,t=>2.5*profile.air*taper(t,duration)*(.022+.22*speed(t)+.055*Math.sin(Math.min(1,t/timing.exit)*Math.PI)**2)*(profile.flutter?.7+.3*Math.sin(t*profile.flutter*Math.PI*2):1));
   noise.connect(filter);filter.connect(gain);
   const pan=context.createStereoPanner?.();
   if(pan){automate(pan.pan,t=>Math.max(-.6,Math.min(.6,direction*(slide(t)*.65-.1))));gain.connect(pan);pan.connect(context.destination);}else gain.connect(context.destination);
   track(noise,[noise,filter,gain,...(pan?[pan]:[])]);
   if(profile.swooshOnly)return;
   const tone=(frequency,envelope,pitch)=>{
    const source=context.createOscillator(),gain=context.createGain();source.type=profile.wave;
    automate(source.frequency,t=>frequency*pitch(t));automate(gain.gain,t=>2.5*envelope(t));
    source.connect(gain);gain.connect(context.destination);track(source,[source,gain]);
   };
   // A rounded elastic body follows the incoming panel rather than striking at a timestamp.
   tone(profile.body,t=>profile.bodyLevel*taper(t,duration)*(.004+.033*speed(t)),t=>Math.max(.2,1+profile.bend*slide(t)+profile.spring*Math.sin(Math.max(0,t-timing.slideDelay)*Math.PI*9)*Math.exp(-3*t)));
   // Overlapping, soft-edged wisps follow the five content entrances; no separate end chime.
   profile.notes.forEach((hz,i)=>{
    const onset=timing.contentDelay+i*timing.contentStep;
    const progress=t=>entryEase((t-onset)/timing.content);
    const envelope=t=>{
     const u=(t-onset)/(timing.content+profile.tail);if(u<=0||u>=1)return 0;
     return profile.level*Math.sin(Math.PI*u)**profile.envelope*(.5+.5*(1-progress(t)));
    };
    const pitch=t=>.9+.1*progress(t)+(profile.spring||.008)*Math.sin(progress(t)*Math.PI*2);
    tone(hz,envelope,pitch);
    if(profile.harmonic)tone(hz*profile.harmonic,t=>envelope(t)*.22,pitch);
   });
  }).catch(()=>{if(id===generation)stop();});
 }
 return {play,stop,unlock};
}
