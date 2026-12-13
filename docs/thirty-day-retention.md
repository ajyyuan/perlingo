# Thirty learning days and daily reviews

Local trial, December 10, 2026. Approved for local commit December 13; not published. This supersedes the twenty-day grouping for this local version; production remains Sites v47 until separately approved for publication.

## Learning path

Thirty learning days each cover one existing 50-word set, in deck order: Day 1 is 1–50, Day 30 is 1451–1500. These are freely navigable learning days, not calendar deadlines. Each set retains five ten-word learning/typed-recall batches and the recognition test. Full perfect passes, repair rounds, spelling/form allowances and first-pass scores remain unchanged. Completing recognition marks the learning day complete. The separate 50-word challenge and context practice remain available; context practice is optional. Existing completion animation, sounds and stopwatches remain.

The previous fixed ten-day second pass is replaced by ongoing calendar reviews. No new vocabulary, forms or contextual grading rules are authored here. Separate context retention and mastery reporting remain future work.

## Daily reviews

Review today appears above the current chapter when words are due, a review is unfinished, or reviews were completed today. It shows the complete due count and a suggested goal of thirty distinct reviewed words. This is a suggestion, not a cap or a prerequisite for new material. At thirty or more due words, the app suggests a review-only day. Due words are served oldest due date first, in batches of at most ten; ties use stable card IDs. The whole backlog remains eligible and visible. There is no debt multiplication for missed calendar days.

Newly completed batch words enter the schedule tomorrow. Previously completed words have no reliable learning dates, so first enrollment makes them due now. Recognition alone does not claim delayed recall. Headword daily reviews use existing typed prompts, answers and full-pass/repair mechanics. The scheduler records each word's first graded result separately, not the eventual successful repair. A correct answer following an unscored spelling/form retry keeps existing test credit but conservatively receives a short next review interval.

Trial intervals: initial review after one day; successive clean daily reviews schedule after 3, 7, 14, then 30 days. Further clean reviews remain on a 30-day interval. A miss/reveal or corrected attempt returns tomorrow and resets the interval. These are transparent trial defaults, not a fitted memory model or an optimal-spacing claim. Scheduling occurs once when the review batch is completed, from the actual completion date. An unfinished batch crossing midnight resumes unchanged; it does not reselect words or apply outcomes twice.

The scheduler uses the device's local calendar date, with calendar-day arithmetic that avoids daylight-saving hour offsets. There are no notifications, enforced study times, auto-advancing course days or speed-based grades. Travel/timezone changes follow the device date. Reviews continue after the thirty sets are complete. Other optional challenges do not independently change the daily-review schedule in this first version.

## Saved progress

Schedule version 4 retains the same thirty set IDs, learning positions, test queues/drafts/feedback, completed tests and batch/recognition times. A full pre-migration snapshot is retained as `previousThirtyDayProgram`; earlier recovery records remain. Prior 150-word day/context tests are preserved as legacy exams, with their original queues, scores, pending answers and timers. An unfinished legacy test is resumable through a quiet roadmap link; it is not relabeled as a completed new 50-word test. Older pre-twenty-day exams remain archived according to their existing migration behavior.

Retention lives in the ordinary course snapshot: per-card due date/interval/review count, a daily completed count, and one resumable review test with first-result evidence and an application guard. Existing explicit account conflict choices remain; there is no new cross-device merge policy. Restart/reset and account ownership remain separate from review scheduling. The review clock has its own key; completed results retain their final time.

## Try it

Isolated sample: http://localhost:5173/lemmas/?preview=retention . It uses separate tab-session storage and skips account initialization. Reset sample restarts only this fixture; real guest/account progress is untouched. The sample starts with ten completed words due now.

1. Check Review today, then review ten words. Leave/reload mid-answer and Resume review; draft/checked feedback and timer should survive.
2. Complete the batch. Review complete shows the score and time. Continue returns to the same learning path, with the due count reduced and today's review count updated.
3. Use Reset sample if needed. Miss a word, repair it and complete the full pass. It receives tomorrow's date; clean first results receive three days. Automated tests inspect the saved scheduling evidence directly.
4. Browse Day 2 and Day 30: ranges are 51–100 and 1451–1500. Learn at your own pace; reviews never lock the path.
5. The normal local app at http://localhost:5173/lemmas/ uses your existing progress and account connection. Prefer the sample URL for disposable answer testing.

## Verification

Full suite: 511 passing tests. Content checks and changed-module syntax checks pass. After the small sample-reset/jump/status refinements, all 21 affected retention/roadmap/path tests pass. Regression coverage includes thirty-set membership, pending answer preservation, legacy challenge migration, recovery idempotence, progress/account validation, overdue carryover, first-result scheduling, duplicate completion protection, midnight resume and leap/year date boundaries. The context coverage report was regenerated for fifty-word days; the authored sentence bank remains unchanged. Hash provenance is recorded in `data/spanish-lemmas/thirty-day-retention-audit.json`.

In-app browser: sample daily review completed 10/10; checked answer/timer resumed after reload; completion returned to the learning path without advancing it. Day 30 and the 390px roadmap were inspected. No real course answers were submitted. Physical device/cross-device testing of the new scheduler is not claimed.
