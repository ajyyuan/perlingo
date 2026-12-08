# Lesson stopwatches

Implemented and approved for commit, December 7, 2026. Not pushed or published.

A quiet m:ss timer sits beside the lesson counter. It has tabular numerals, no ticking sound or animation, and no live screen-reader announcements. A batch includes its learning cards, ready screen, recall, feedback and retries. Recognition, day challenges and optional context tests each have their own clock. Completion freezes the timer and displays a small lesson-time line below the results. Old results without recorded time omit that line; existing unfinished lessons begin timing from their first visit after this update.

Leaving for the roadmap or hiding the tab pauses and saves elapsed time. Returning resumes it; reloading returns to the roadmap with time retained for the next resume. Visible lesson time includes reading feedback/help and inactivity; this is not an attention detector. Explicitly restarting a day/context test starts a new clock. Ordinary retry passes do not reset it.

Only accumulated milliseconds are stored, in optional `lessonTimes` progress metadata keyed by batch/set/exam; no running timestamps survive reload. Existing progress validation accepts older saves and restores valid timer entries. The timer follows the existing progress saving/account conflict mechanism. It checkpoints every 15 seconds and on rendering, visibility changes and page exit; an abrupt process crash may lose the last interval. Simultaneous devices are not merged into a combined study-time total. Account replacement discards the outgoing running clock rather than writing it into the incoming account.

## Local checks

Open http://localhost:5173/lemmas/ and resume a lesson. Check the small timer beside the question/card count. Return to Your days, wait, then resume: time should continue from where you left. Hide the tab and return; reload and resume. Finish a batch to see its final time. A new batch or recognition starts a separate clock; retries remain on the existing one.

For an isolated completion sample, open http://localhost:5173/lemmas/sound-preview.html: batch/set fixtures show 3:42 and day shows 12:22. These sample times are not saved to your course.

Automated checks cover accumulated-time pause/resume and reload, progress validation, lesson boundaries, account isolation, corrupt metadata and completion formatting. Browser checked the actual saved lesson timer and reload/resume without submitting or advancing answers.

Validation: the full run passed 506 of 507 tests; its only failure was the frozen progress-file digest, updated through `data/spanish-lemmas/lesson-stopwatch-audit.json`. All 12 affected stopwatch/verb-form tests then passed. Content checks pass. Browser also checked the timer and completion-time line at 320px.
