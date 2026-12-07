# F2 · Path progress animation

Implemented locally December 6, 2026; committed as `0e078a7542`. F1 was committed as `699d1dff32`. F2 is committed; not published.

When a fresh test completion adds a batch or completes a path node, the app keeps a temporary before/after presentation snapshot. Returning to the same day's roadmap plays it once. A batch fills its small marker without counting the set as complete. Recognition completion draws the node check, settles the face and spark, updates day/course progress, and traces forward toward the current next step. A newly completed day also animates its day-selector mark. Optional context remains optional; the existing next-step selection rules are unchanged.

Five compact markers beneath each set show actual completed batches. Recognition is still required for the node's completed checkmark. Nodes and path coordinates stay fixed. On the first return, the completed node is brought into view; the animation itself does not scroll or move the layout. Buttons remain usable throughout and any rerender cancels the current animation. Reduced motion shows the final state immediately with an accessible result announcement.

The snapshot is not persisted or synced. It is consumed on returning home (discarded if another day is shown), and cleared when account progress is applied. Reloading or reopening old results does not replay it. Multiple completions before returning show the latest completion only. This update changes no grading, saved completion values, sound, unlock rules or continuation actions. F3 now adds automatic opening of the highlighted lesson card after this animation, committed as `f832c9b5d1`. The local F4/F6 follow-up adds a reward token landing on the node and coordinates path motion with a shared sound score; [current behavior](f4-sound-design.md).

## Preview

Open http://localhost:5173/lemmas/path-progress-preview.html. The sample fixture does not read/write account or course progress.

1. Choose **Complete a batch**: two of five markers fill; the set and day stay unfinished.
2. Choose **Complete a set**: the check draws, the path trace leads to the next node, and desktop progress reaches 1/5 activities and 1/30 sets.
3. Choose **Complete a day**: all three sets and the day challenge are complete; optional context is next and the day selector is checked.
4. Repeat with **Reduced motion** checked: final results appear immediately.
5. In the actual app, finish a test, then choose the return action or **Your days**. Return to the map again: no replay.

Verified sample desktop and 390px mobile layouts, final progress values, trace cleanup and reduced-motion behavior in the in-app browser. Full suite: 486 tests passed, followed by a passing additional integration regression that drives the real completion/home handlers and verifies one-time playback (all five focused path-progress tests pass). Tests also cover batch/recognition separation, day and second-pass completion, unchanged path geometry and immutable progress. No scored answers were submitted in the user's existing profile during browser verification.
