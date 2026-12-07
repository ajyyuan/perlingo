# F1 · Completion celebration baseline

Current follow-up: [F4 + F6 coordinated rewards](f4-sound-design.md) supersede the motion and sound described below. F3 now routes Continue back through the roadmap. The following is the historical F1 baseline, committed as `699d1dff32`.

Implemented locally December 6, 2026; approved for local commit. Not published.

Completed ten-word batches, the fifth batch, recognition sets, day challenges and context reviews now use a dedicated completion screen. The screen shows the actual completed test size, the original first-try score (including partial-pass labels), and five batch markers plus recognition status when applicable. Finishing the fifth batch celebrates recall practice while explicitly identifying recognition as the next test; it does not mark the set complete prematurely.

Fresh completions draw the checkmark, settle a medal, emit a short decorative burst and reveal the results in sequence. Motion uses transforms and opacity, ends automatically, and respects reduced-motion preferences. Actions remain usable throughout. Restored results show the same screen without replaying the celebration. Existing next-batch, recognition-test, next-set, day-challenge, return and restart actions retain their behavior. Scoring, progress persistence and full-pass rules are unchanged.

The existing completion chime and sound preference are preserved. No sound gain or pronunciation changes are included. F4 is still planned; F1 does not claim the broader sound-design work is complete. F2 path advancement and F3 continuation improvements also remain planned.

## Preview and checks

Open http://localhost:5173/lemmas/completion-preview.html. The isolated preview uses labelled sample results and the same renderer/styles as the app; it does not read or write course progress and is silent. Switch Batch, Five batches, Set and Day challenge, and use Replay celebration to inspect the motion. In the app, finish a batch normally and press Continue after its final answer to see the real result and existing continuation action. Reopen a completed result to verify it stays quiet.

Browser checks covered sample batch/set/fifth-batch states, replay and a 390px layout with no horizontal overflow. The full suite passes 482 tests; new summary tests verify honest batch/recognition states, unchanged input, partial first-pass scores and restored rendering without the celebration class. Changed modules pass syntax checks. Actual course completion was not submitted in the user's saved profile during browser testing.
