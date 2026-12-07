# Twenty-day program — historical December 5 prototype

**Superseded December 6:** the [visual roadmap](visual-roadmap.md) restores full-pass and recognition tests. The twenty-day grouping remains; SRS/context expansion is paused. The implementation and validation record below describes the prior prototype, not the current testing rules.

This is the first implementation step of the agreed program, not the completed retention system. It is local and awaiting user testing; nothing is committed or published.

## Implemented

The unchanged 1,500 headword/POS cards retain their thirty 50-word sets. Days 1–10 each contain three sets (150 words), in deck order. Days 11–20 revisit blocks in this order: 1–150, 751–900, 151–300, 901–1050, 301–450, 1051–1200, 451–600, 1201–1350, 601–750, 1351–1500. Program days are freely navigable and do not advance with calendar time.

First-pass sets retain five learning batches of ten. Each batch starts with learning cards and shuffled typed recall. Finish the questions, then repair misses unaided. Repair includes up to three encountered words to separate retries; new mistakes on those words also require repair. A successful repair finishes the batch without another full pass. Five completed batches finish the set; there is no mandatory recognition test or additional day test. The previous spelling/accent/form correction allowances and first-pass scoring are retained. “Practiced” describes completion, not delayed retention.

The second-pass main action starts cold typed recall over its 150 words using the same finish-after-repair rule. This foundation uses the existing resumable assessment screen, not the planned interleaved ten-word headword/context batches. Headword recall on first-pass days and sentence practice on every day are under Optional practice. Existing sentence content, permitted answers, explanation and pronunciation behavior are unchanged. Starting a completed assessment again makes a fresh attempt; the inline restart confirmation and partial first-score history rules remain.

Twenty navigation buttons appear in two labelled rows on desktop and wrap into five columns per row on narrow screens. Search and reference cards remain available under their existing answer-reveal restrictions.

## Progress and migration

The existing storage key and account-sync path are retained. Schedule version 3 keeps 50-word set membership and positions intact. Flow version 5 removes the mandatory recognition gate. Pending typed questions keep queues, drafts, feedback, retries and first scores; only their completion rule changes. Previously completed batches/sets remain completed. An already-started legacy recognition test remains resumable with its original perfect-pass rules.

A complete pre-migration snapshot is stored as `previousProgram` in the migrated progress object, including prior archives and unfinished day tests. Old 250-word and earlier day assessments are retained in `previousDayExams`; they never count toward a new 150-word day. This is recovery data, not an in-app restore control. Current exams, notes and old snapshots are not merged across different users. Existing account conflict choices remain explicit. Migration is idempotent, and recovery travels with the saved progress payload.

## Next steps — not implemented

- Real-date review scheduling with a bounded daily queue, overdue carryover and review-only days.
- Separate headword/context review histories and corrected-versus-unaided results.
- Second-pass ten-word batches alternating headword recall, explicit teaching of required forms, context questions and repairs.
- Post-program maintenance and retention reporting.
- Timers and gamification, to be designed separately.

## Preview and checks

Run `npm run dev`, then open http://localhost:5173/lemmas/. The app resumes saved activity; select Your days to see the schedule. Use a guest origin without signing in for disposable answer testing; do not resolve existing account conflicts merely to test the UI.

1. Check Day 1 (1–150), Day 10 (1351–1500), Day 12 (751–900), Day 13 (151–300), and Day 20 (1351–1500).
2. In a ten-word batch, reveal one answer and answer the remaining questions correctly. Repair the missed item and any filler questions. Expect Ten checked, with no new full pass. Finish five batches: expect Set complete, with no recognition gate.
3. On Day 12, start recall: it should go straight to a 150-question typed attempt. Type an unfinished answer and reload; the same question/draft should resume.
4. Open Optional practice → Sentence practice. Existing contextual answers and form explanations should behave as before.
5. At a narrow width, all twenty day controls should remain reachable without horizontal page scrolling.

Tests cover full two-pass membership, completion after repair, new repair misses, duplicate submission/advance protection, migrated completion and drafts, preserved recovery/archives, all twenty exam restores, wrong-day rejection, and account progress round trips. The context coverage report is regenerated for the new day membership; no sentence or answer inventory changes. Assessment hash provenance is extended in `data/spanish-lemmas/twenty-day-program-audit.json`.

Verified December 5: all 474 tests passed using `npm test -- tests/*.test.js tests/*.test.mjs perlingo-challenge/tests/*.test.mjs`; `npm run check`, changed-module syntax checks and `git diff --check` passed. The Codex in-app browser confirmed the twenty-day navigation, Day 12 range and 390px document width without horizontal overflow. No scored answers were submitted in an existing user profile. An existing account conflict was left unresolved.
