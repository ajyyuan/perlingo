import test from 'node:test';
import assert from 'node:assert/strict';
import {courseTransition} from '../lemmas/course-motion.js';
const home={home:true,kind:'journey',day:'Day 1'},word={kind:'course-study',word:'casa'},quiz={kind:'quiz typed',quiz:true,prompt:'house|1 / 10',feedback:''};
test('reviewed navigation and lesson transitions are classified without animating selection redraws',()=>{
 assert.equal(courseTransition({},home),null);
 assert.equal(courseTransition(home,{...home}),null);
 assert.equal(courseTransition(home,{...home,day:'Day 2'}),'day');
 assert.equal(courseTransition(home,word),'enter');
 assert.equal(courseTransition(word,home),'home');
 assert.equal(courseTransition(word,{...word,word:'con'}),'word');
 assert.equal(courseTransition(word,{kind:'concept stage',stage:'Test your recall.'}),'stage');
 assert.equal(courseTransition(quiz,{...quiz,prompt:'book|2 / 10'}),'question');
});
test('feedback uses its own choreography; rewards, draft corrections and timer redraws remain still',()=>{
 assert.equal(courseTransition(quiz,{...quiz,feedback:'Correct',correct:true}),'correct');
 assert.equal(courseTransition(quiz,{...quiz,feedback:'Expected',correct:false}),'incorrect');
 assert.equal(courseTransition(quiz,{...quiz}),null);
 assert.equal(courseTransition({...quiz,reward:true},home),null);
 assert.equal(courseTransition(word,{reward:true}),null);
 assert.equal(courseTransition(home,{...home,day:'Day 2'},{rewardPath:true}),null);
});

import {lessonReviewTiming} from '../lemmas/lesson-review-timing.js';
test('old question clears before incoming text appears',()=>{
 const beat=lessonReviewTiming('question');assert.ok(beat.slideDelay>=beat.exit);
});

test('starting recall has its own transition, separate from later questions',()=>{
 assert.equal(courseTransition({kind:'concept stage',stage:'Find the Spanish.'},quiz),'test-start');
 assert.equal(courseTransition(quiz,{...quiz,prompt:'book|2 / 10'}),'question');
 assert.notDeepEqual(lessonReviewTiming('test-start'),lessonReviewTiming('question'));
});
