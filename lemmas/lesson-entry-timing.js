// Seconds from the start of the shared entrance sequence.
export const entryTiming={exit:.56,slideDelay:.14,slide:.72,contentDelay:.32,contentStep:.085,content:.44};
// The same cubic-bezier progress used by the slide and staggered entrances.
export function entryEase(time){
 const t=Math.max(0,Math.min(1,time));if(t===0||t===1)return t;let lo=0,hi=1;
 const curve=(u,a,b)=>3*(1-u)*(1-u)*u*a+3*(1-u)*u*u*b+u*u*u;
 for(let i=0;i<18;i++){const m=(lo+hi)/2;if(curve(m,.16,.3)<t)lo=m;else hi=m;}
 return curve((lo+hi)/2,1,1);
}
export function entryTravel(time){
 const p=entryEase(time);
 return p<.78?1-(p/.78)*1.012:-.012+(p-.78)/.22*.012;
}
