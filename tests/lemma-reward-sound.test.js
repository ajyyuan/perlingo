import test from 'node:test';
import assert from 'node:assert/strict';
import {createRewardSound,rewardCues} from '../lemmas/reward-sound.js';
function fixture(){
 const oscillators=[];let resume=()=>Promise.resolve();
 class Context{state='running';currentTime=10;destination={};resume(){return resume();}createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}createOscillator(){const o={frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){},start(at){this.at=at;},stop(){this.stopped=true;}};oscillators.push(o);return o;}}
 let enabled=true;return {oscillators,sound:createRewardSound({AudioContext:Context,enabled:()=>enabled}),mute(){enabled=false;},delay(){let resolve;resume=()=>new Promise(r=>resolve=r);return ()=>resolve();}};
}
test('reward motifs are bounded and distinct, with quiet interaction cues',()=>{assert.equal(Object.keys(rewardCues).length,5);assert.ok(rewardCues.day.length>rewardCues.batch.length);for(const notes of Object.values(rewardCues)){assert.ok(notes.every(n=>n[3]<=.15));assert.ok(Math.max(...notes.map(n=>n[1]+n[2]))<2.6);}assert.ok(rewardCues.select[0][3]<Math.max(...rewardCues.batch.map(n=>n[3])));});
test('muted rewards allocate no audio; stop silences all scheduled notes',async()=>{const f=fixture();f.sound.play('day');await Promise.resolve();assert.equal(f.oscillators.length,rewardCues.day.length);f.sound.stop();assert.ok(f.oscillators.every(o=>o.stopped&&o.onended===null));f.mute();f.sound.play('batch');await Promise.resolve();assert.equal(f.oscillators.length,rewardCues.day.length);});
test('navigation while audio unlock is pending cancels stale reward',async()=>{const f=fixture(),resolve=f.delay();f.sound.play('set');f.sound.stop();resolve();await Promise.resolve();assert.equal(f.oscillators.length,0);});
test('muting during audio unlock prevents playback',async()=>{const f=fixture(),resolve=f.delay();f.sound.play('batch');f.mute();resolve();await Promise.resolve();assert.equal(f.oscillators.length,0);});
test('missing audio support is silent and nonblocking',()=>{const sound=createRewardSound({AudioContext:null});assert.doesNotThrow(()=>{sound.play('day');sound.stop();});});

test('set and day melodies rise to high do, with the day chord on that same arrival',()=>{
 for(const [kind,pitches] of [['set',[523.25,587.33,659.25,783.99,1046.5]],['day',[523.25,587.33,659.25,783.99,987.77,1046.5]]]){
  const melody=rewardCues[kind].filter(n=>n[4]==='triangle'&&n[0]>500);
  assert.deepEqual(melody.map(n=>n[0]),pitches);
  assert.ok(melody.every((n,i)=>i===0||n[1]>melody[i-1][1]));
 }
 const finalDo=rewardCues.day.find(n=>n[0]===1046.5&&n[4]==='triangle');
 const chord=rewardCues.day.filter(n=>[261.63,329.63,392].includes(n[0]));
 assert.equal(chord.length,3);assert.ok(chord.every(n=>n[1]===finalDo[1]));
 assert.ok(rewardCues.day.every(n=>n[4]!=='triangle'||n[0]!==1046.5||n[1]===finalDo[1]));
});
