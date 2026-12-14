import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {combineNotes} from '../lemmas/notes-library.js';
import {studyRows} from '../lemmas/study-card.js';
import {BATCH} from '../lemmas/workflow.js';
import {createCourseProgress} from '../lemmas/progress.js';
import {courseScenes} from '../lemmas/study-art-data.js';
import {sampleStart,startSample} from '../lemmas/illustration-preview.js';
import {studyArt} from '../lemmas/study-art.js';
import {idsForSet} from '../lemmas/session.js';

const read=n=>JSON.parse(readFileSync(new URL('../lemmas/data/'+n+'.json',import.meta.url)));
test('main study cards preserve every existing form row across all 1500 notes',()=>{
 const {notes}=combineNotes(read('notes'),read('context'));
 assert.equal(notes.length,1500);
 for(const note of notes){assert.deepEqual(studyRows(note).map(r=>[r.sourceLabel,r.lemma]),note.forms);assert.ok(note.examples.length);}
 assert.equal(studyRows(notes.find(n=>n.word==='tener'))[0].label,'I');
});

test('course art covers every batch, using stable IDs and valid local image cells',()=>{
 const deck=read('deck'),first=idsForSet(deck,0);
 const omitted=['que:H','que:C','suyo:X','lo:L','más:R','me:L','pero:C','nos:L','te:L'];
 assert.deepEqual(first.filter(id=>!studyArt(id)),omitted.map(key=>'corpes:'+key));
 const ids=new Set(deck.map(card=>card.id));
 assert.equal(new Set(courseScenes.map(([key])=>key)).size,courseScenes.length);
 for(const [key,scene] of courseScenes){
  assert.ok(ids.has('corpes:'+key),key);
  if(Array.isArray(scene)){
   const [sheet,cell]=scene;
   assert.ok(Number.isInteger(sheet)&&Number.isInteger(cell)&&cell>=0&&cell<16,key);
  }else assert.match(scene,/^[a-z]+$/);
 }
 assert.equal(studyArt('corpes:unknown:N'),'');
 for(let i=0;i<deck.length;i+=BATCH){
  assert.ok(deck.slice(i,i+BATCH).some(c=>studyArt(c.id)),i);
 }
 const used=new Set();
 for(const {id} of deck){
  const html=studyArt(id);
  if(!html)continue;
  assert.match(html,/aria-hidden="true"/);
  const files=[...html.matchAll(/src="\/lemmas\/illustrations\/([a-z]+|sheets\/\d+)\.webp"/g)];
  assert.ok(files.length,id);
  assert.equal(files.length,html.match(/alt=""/g).length);
  for(const [,file] of files)used.add(file+'.webp');
 }
 const dir=new URL('../lemmas/illustrations/',import.meta.url);
 const files=readdirSync(dir,{recursive:true}).filter(file=>file.endsWith('.webp'));
 assert.deepEqual([...used].sort(),files.sort());
 for(const file of used){
  const data=readFileSync(new URL(file,dir));
  assert.equal(data.toString('ascii',8,12),'WEBP',file);
  const sheet=file.startsWith('sheets/');
  assert.ok(data.length<(sheet?500000:100000),file);
  if(sheet){
   assert.equal(data.toString('ascii',12,16),'VP8X',file);
   assert.equal(data.readUIntLE(24,3)+1,1024,file);
   assert.equal(data.readUIntLE(27,3)+1,1024,file);
  }
 }
 for(const [a,b] of [['el:T','un:T'],['a:P','por:P'],['este:D','ese:D'],['y:C','o:C'],
   ['mañana:N','mañana:R'],['cuarto:M','cuarto:N'],['medio:M','medio:N']]){
  assert.notEqual(studyArt('corpes:'+a),studyArt('corpes:'+b),a);
 }
});

test('illustration samples start at every batch without sharing progress keys',()=>{
 const keys=new Set(),deck=read('deck');
 for(let day=1;day<=30;day++)for(let batch=1;batch<=5;batch++){
  const start=sampleStart(new URLSearchParams({day,batch})),data=createCourseProgress(deck);
  startSample(data,start);
  keys.add(start.key);
  assert.equal(data.day,day-1);
  assert.equal(data.set,day-1);
  assert.equal(data.flows[data.set].batch,batch-1);
  assert.equal(data.flows[data.set].phase,'learn');
 }
 assert.equal(keys.size,150);
 assert.deepEqual(sampleStart(new URLSearchParams('day=31&batch=-1')),sampleStart(new URLSearchParams()));
});
