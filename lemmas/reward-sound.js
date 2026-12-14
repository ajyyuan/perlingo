import {rewardTiming as beat} from './reward-timing.js';
// Original score: [frequency, onset, duration, gain, waveform, end frequency].
// Woody mallet fundamentals, glassy overtones and a soft descending impact.
const mallet=(hz,at,level=.075,sustain=.32)=>[[hz,at,sustain,level,'triangle'],[hz*3,at,.12,level*.19,'sine'],[hz*2,at+.045,.48,level*.16,'sine']];
const landing=[[160,beat.impact,.16,.15,'sine',65],...mallet(523.25,beat.impact,.095),...mallet(783.99,beat.impact,.05)];
const tally=[...mallet(659.25,beat.words,.05),...mallet(783.99,beat.score,.055),...mallet(1046.5,beat.batch,.07)];
export const rewardCues={
 batch:[[260,0,.2,.035,'sine',520],...landing,...tally],
 // Related ascending melodies: set C–D–E–G–C; day C–D–E–G–B–C.
 set:[[260,0,.2,.035,'sine',520],[160,beat.impact,.16,.15,'sine',65],...mallet(523.25,beat.impact,.095),...mallet(587.33,.5,.06),...mallet(659.25,beat.words,.05),...mallet(783.99,beat.score,.055),...mallet(1046.5,beat.batch,.07,.5)],
 // The final melody note and its lower C-major chord share one arrival.
 day:[[260,0,.2,.035,'sine',520],[160,beat.impact,.16,.15,'sine',65],...mallet(523.25,beat.impact,.095),...mallet(587.33,.5,.06),...mallet(659.25,beat.words,.05),...mallet(783.99,beat.score,.055),...mallet(987.77,beat.batch,.06),...mallet(1046.5,beat.dayFinale,.075,.8),
  [261.63,beat.dayFinale,.75,.045,'triangle'],[329.63,beat.dayFinale,.7,.035,'sine'],[392,beat.dayFinale,.7,.03,'sine']],
 progress:[[220,.03,.25,.03,'sine',660],[140,beat.pathImpact,.16,.11,'sine',60],...mallet(523.25,beat.pathImpact,.055),...mallet(659.25,beat.pathTrace,.035),...mallet(783.99,beat.pathNext,.05)],
 select:[[720,0,.065,.1225,'sine',960],[1440,.02,.09,.0315,'sine']]
};
export function createRewardSound({enabled=()=>true,AudioContext=globalThis.AudioContext||globalThis.webkitAudioContext}={}){
 let context,generation=0;const nodes=new Set();
 function stop(){generation++;for(const {osc,gain} of nodes){osc.onended=null;try{osc.stop();}catch{}osc.disconnect();gain.disconnect();}nodes.clear();}
 function play(kind,{reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false}={}){
  stop();if(!enabled()||!rewardCues[kind]||!AudioContext)return;
  const id=generation,started=performance.now();
  try{context??=new AudioContext();Promise.resolve(context.resume()).then(()=>{
   const elapsed=(performance.now()-started)/1000;
   if(id!==generation||!enabled()||context.state!=='running'||elapsed>.25)return;
   const score=reducedMotion&&kind!=='select'?mallet(783.99,0,.065):rewardCues[kind];
   for(const [hz,delay,duration,level,type='sine',endHz=hz] of score){
    const osc=context.createOscillator(),gain=context.createGain(),at=context.currentTime+Math.max(0,delay-elapsed),entry={osc,gain};nodes.add(entry);
    osc.type=type;osc.frequency.setValueAtTime(hz,at);osc.frequency.exponentialRampToValueAtTime(endHz,at+Math.min(duration,.15));
    gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(level*(kind==='select'?1:2.5),at+.006);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
    osc.connect(gain);gain.connect(context.destination);osc.onended=()=>{osc.disconnect();gain.disconnect();nodes.delete(entry);};osc.start(at);osc.stop(at+duration+.02);
   }
  }).catch(()=>{if(id===generation)stop();});}catch{stop();}
 }
 return {play,stop};
}
