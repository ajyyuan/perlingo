import test from 'node:test';
import assert from 'node:assert/strict';
import {createLessonEntrySound} from '../lemmas/lesson-entry-sound.js';
function audio(){
 const sources=[];let release;
 const param=()=>({value:0,setValueCurveAtTime(curve,at,duration){this.curve=curve;this.at=at;this.duration=duration;},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}});
 const node=()=>({connect(target){this.output=target;},disconnect(){},gain:param(),frequency:param(),Q:param()});
 class Context{
  state='running';currentTime=0;sampleRate=100;destination={};
  resume(){return new Promise(r=>release=r);}
  createGain(){return node();}createBiquadFilter(){return node();}
  createBuffer(_,length){return {getChannelData:()=>new Float32Array(length)};}
  source(){const n={...node(),start(at){n.at=at;},stop(){n.stopped=true;}};sources.push(n);return n;}
  createOscillator(){return this.source();}createBufferSource(){return this.source();}
 }
 return {Context,sources,resume:()=>release()};
}
test('continuous entry audio overlaps travel and content layers; stop cancels every source',async()=>{
 const f=audio(),sound=createLessonEntrySound({AudioContext:f.Context,now:()=>0});sound.play();f.resume();await Promise.resolve();await Promise.resolve();assert.equal(f.sources.length,7);assert.ok(f.sources.every(n=>n.at===0));assert.ok(f.sources.slice(1).every(n=>n.frequency.curve.length===192));sound.stop();assert.ok(f.sources.every(n=>n.stopped));
});
test('interruption while audio resumes prevents stale playback',async()=>{
 const f=audio(),sound=createLessonEntrySound({AudioContext:f.Context,now:()=>0});sound.play();sound.stop();f.resume();await Promise.resolve();await Promise.resolve();assert.equal(f.sources.length,0);
});
test('mute and reduced motion create no audio context',()=>{
 let created=0;class Context{constructor(){created++;}}
 createLessonEntrySound({AudioContext:Context,enabled:()=>false}).play();createLessonEntrySound({AudioContext:Context}).play({reducedMotion:true});assert.equal(created,0);
});

test('all ten options produce distinct, finite sound curves and cancel cleanly',async()=>{
 const {entrySoundOptions}=await import('../lemmas/lesson-entry-sound-options.js');
 assert.equal(entrySoundOptions.length,10);assert.equal(new Set(entrySoundOptions.map(p=>p.id)).size,10);
 const signatures=new Set();
 for(const option of entrySoundOptions){
  const f=audio(),sound=createLessonEntrySound({AudioContext:f.Context,now:()=>0});sound.play({option:option.id});f.resume();await Promise.resolve();await Promise.resolve();
  assert.ok(f.sources.length>=7,option.id);
  const curves=f.sources.slice(1).map(n=>Array.from(n.frequency.curve));
  assert.ok(curves.flat().every(v=>Number.isFinite(v)&&v>0),option.id);signatures.add(JSON.stringify({curves,gains:f.sources.slice(1).map(n=>Array.from(n.output.gain.curve)),filter:Array.from(f.sources[0].output.frequency.curve)}));
  sound.stop();assert.ok(f.sources.every(n=>n.stopped),option.id);
 }
 assert.equal(signatures.size,10);
});

test('all lesson sound timings produce finite automation for every texture',async()=>{
 const {lessonReviewTiming}=await import('../lemmas/lesson-review-timing.js');
 const {entrySoundOptions}=await import('../lemmas/lesson-entry-sound-options.js');
 for(const kind of ['word','word-layout','question','stage','test-start','correct','incorrect','example','translation']){
  for(const option of entrySoundOptions){
   const f=audio(),sound=createLessonEntrySound({AudioContext:f.Context,now:()=>0});
   sound.play({timing:lessonReviewTiming(kind),option:option.id,direction:-1});f.resume();await Promise.resolve();await Promise.resolve();
   assert.ok(f.sources.length>=7,kind+' '+option.id);
   for(const source of f.sources.slice(1)){assert.ok([...source.frequency.curve].every(v=>Number.isFinite(v)&&v>0));assert.ok([...source.output.gain.curve].every(v=>Number.isFinite(v)&&v>=0));}
   sound.stop();assert.ok(f.sources.every(n=>n.stopped));
  }
 }
});

test('focused swooshes contain only noise and end with scene travel',async()=>{
 const {focusedSoundOptions}=await import('../lemmas/lesson-entry-sound-options.js');
 const {lessonReviewTiming}=await import('../lemmas/lesson-review-timing.js');
 for(const option of focusedSoundOptions){
  const f=audio(),sound=createLessonEntrySound({AudioContext:f.Context,now:()=>0}),timing=lessonReviewTiming('word');
  sound.play({option:option.id,timing});f.resume();await Promise.resolve();await Promise.resolve();
  assert.equal(f.sources.length,1,'no tonal body or trailing notes');
  assert.ok([...f.sources[0].output.frequency.curve].every(Number.isFinite));
  assert.equal(f.sources[0].output.frequency.duration,timing.slideDelay+timing.slide+.06);
  sound.stop();assert.ok(f.sources.every(n=>n.stopped));
 }
 assert.ok(focusedSoundOptions[1].air<focusedSoundOptions[0].air);
 assert.ok(focusedSoundOptions[1].cutoff>focusedSoundOptions[0].cutoff);
});
