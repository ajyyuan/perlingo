// Ten original synthesized directions, all scored against the same scene movement.
const base={smooth:.7,filter:'bandpass',q:.55,cutoff:450,range:1900,air:1,body:185,bodyLevel:1,bend:.65,spring:0,wave:'sine',notes:[392,523.25,659.25,783.99,1046.5],level:.012,tail:.16,envelope:2,flutter:0,harmonic:0};
export const entrySoundOptions=[
 {id:'silk',name:'Silk',description:'Airy glide with soft, overlapping tonal trails. The previous version.',...base},
 {...base,id:'felt',name:'Felt',description:'Low, cushioned movement; soft brushed air and almost no sparkle.',smooth:.9,filter:'lowpass',cutoff:220,range:750,air:1.3,body:110,bodyLevel:.7,bend:.3,notes:[196,220,261.63,293.66,329.63],level:.008,tail:.22},
 {...base,id:'glass',name:'Glass',description:'Clear, luminous swells with ringing overtones.',smooth:.4,cutoff:1800,range:2600,air:.35,bodyLevel:.3,notes:[784,1046.5,1318.51,1567.98,2093],level:.014,harmonic:2.01,tail:.3},
 {...base,id:'water',name:'Water',description:'Resonant liquid movement and soft, bending droplets.',smooth:.8,q:4,cutoff:280,range:1450,air:1.4,body:250,bend:1.5,spring:.15,notes:[392,493.88,587.33,659.25,784],level:.017,tail:.22},
 {...base,id:'rubber',name:'Rubber',description:'A playful elastic stretch, rounded bounce and springy settling.',smooth:.85,cutoff:220,range:850,air:.45,body:140,bodyLevel:2,bend:1.8,spring:.35,wave:'triangle',notes:[196,246.94,293.66,392,493.88],level:.017,tail:.08},
 {...base,id:'paper',name:'Paper',description:'Textured swishing and small brushed flutters; nearly unpitched.',smooth:.1,filter:'highpass',cutoff:700,range:2100,air:.8,bodyLevel:.12,level:.002,flutter:27,tail:.04},
 {...base,id:'arcade',name:'Arcade',description:'Bright electronic motion with a rising, rounded synth cascade.',smooth:.5,cutoff:900,range:2400,air:.35,body:260,bodyLevel:.65,wave:'triangle',bend:.9,notes:[523.25,659.25,784,1046.5,1318.51],level:.018,envelope:3,tail:.08},
 {...base,id:'magnetic',name:'Magnetic',description:'A low sci-fi pull, focused resonance and a smooth electronic lock-in.',smooth:.8,q:2.2,cutoff:150,range:1100,air:1.2,body:80,bodyLevel:1.8,bend:2,spring:.07,notes:[164.81,220,293.66,329.63,440],level:.012,tail:.2},
 {...base,id:'stardust',name:'Stardust',description:'Wide, shimmering air with fine high-frequency trails.',smooth:.2,filter:'highpass',cutoff:2200,range:2400,air:.45,bodyLevel:.15,notes:[1046.5,1318.51,1567.98,2093,2637.02],level:.01,harmonic:1.5,flutter:12,tail:.3},
 {...base,id:'wood',name:'Wood',description:'Warm, tactile movement with short woody resonances as content arrives.',smooth:.8,q:1.3,cutoff:320,range:900,air:.6,body:165,bodyLevel:1.25,wave:'triangle',notes:[261.63,329.63,392,523.25,659.25],level:.022,envelope:5,tail:.035}
];
export const focusedSoundOptions=[
 {...entrySoundOptions[1],id:'felt-swoosh',name:'Felt swoosh',description:'Just the cushioned air movement from Felt; no bass tone or tonal trails.',swooshOnly:true},
 {...entrySoundOptions[1],id:'light-swoosh',name:'Light swoosh',description:'A softer, lighter sweep with less low-end weight and a slightly higher air texture.',swooshOnly:true,smooth:.72,filter:'bandpass',q:.45,cutoff:800,range:1250,air:.48}
];
export const entrySoundOption=id=>[...entrySoundOptions,...focusedSoundOptions].find(p=>p.id===id)||entrySoundOptions[0];
