export const SETS_PER_DAY=3;
export const WORDS_PER_DAY=150;
export const DAY_COUNT=20;
export const SCHEDULE_VERSION=3;
export const SECOND_PASS=[0,5,1,6,2,7,3,8,4,9];
export const blockForDay=day=>day<10?day:SECOND_PASS[day-10];
export const setsForDay=day=>Array.from({length:SETS_PER_DAY},(_,i)=>blockForDay(day)*SETS_PER_DAY+i);
