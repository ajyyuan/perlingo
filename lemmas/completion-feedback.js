import {createRewardSound} from './reward-sound.js';
import {animateCompletion} from './completion-motion.js';
export function createCompletionFeedback(options){
 const sound=createRewardSound(options);let cleanup=()=>{};
 return {
  play:sound.play,
  stop(){sound.stop();cleanup();cleanup=()=>{};},
  celebrate(host,kind='batch',motion={}){cleanup();const body=host.querySelector('.concept-body');if(!body)return;body.dataset.reward=kind;cleanup=animateCompletion(host,motion);sound.play(kind,{reducedMotion:motion.reducedMotion});}
 };
}
