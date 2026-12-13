// Seconds; sound follows each review interaction instead of the longer scene entrance.
export function lessonReviewTiming(kind){
 if(kind==='test-start')return {exit:.3,slideDelay:.12,slide:.72,contentDelay:.24,contentStep:.045,content:.36};
 if(kind==='question')return {exit:.22,slideDelay:.22,slide:.65,contentDelay:.22,contentStep:.04,content:.49};
 if(kind==='translation')return {exit:.25,slideDelay:0,slide:.42,contentDelay:.02,contentStep:.025,content:.3};
 if(kind==='correct'||kind==='incorrect')return {exit:kind==='correct'?.36:.32,slideDelay:.1,slide:.52,contentDelay:.1,contentStep:.05,content:.36};
 if(kind==='example')return {exit:.3,slideDelay:.1,slide:.46,contentDelay:.1,contentStep:.025,content:.36};
 return {exit:.3,slideDelay:.1,slide:.65,contentDelay:.1,contentStep:.04,content:.49};
}
