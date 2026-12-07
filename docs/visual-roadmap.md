# Visual learning roadmap — December 6, 2026

Approved for a local commit on December 6; not published. This supersedes the shorter repair flow from the December 5 prototype. The user redirected work toward an inviting, game-like interface and paused SRS/content expansion.

## Experience

The app opens on Your days, now a curved lesson path. Each selected learning day has three raised set nodes, a gold Day challenge node, and an In context practice node. The twenty-day grouping and alternating second-pass order remain. Second-pass days expose their headword and context assessments. All nodes and days remain accessible; pale upcoming nodes are not locks.

The map uses green lesson medallions, a chapter banner, a small garden illustration, gold challenge accents, completed checkmarks, press/hover depth and a next-step callout. A desktop sidebar shows the day's completed activities and the course's completed sets, with a day selector. On phones, the selector becomes a horizontally scrollable row above the path. Focus outlines, accessible labels, keyboard navigation, and reduced-motion support are retained. The next-step callout stays still. No streaks, XP, timers, paid rewards, notifications or fabricated mastery were added.

Continue resumes an unfinished exam or set on the selected day when available, otherwise the first unfinished node. Set completion comes from the saved set test, not the practiced count. The route's day check requires all learning sets (first pass) and the day challenge; optional context practice is separate. The day activity ring counts all displayed activities, including optional context. Stats describe completion only, not retention. A completed node offers its existing completed set/result or another exam attempt using the established behavior.

Tapping a node opens an inline lesson card without starting or switching activities. Set cards show five batch markers, recognition-test completion and Start/Resume/View result; assessment cards show the current pass or repair count and Start/Resume/Practice again. Close with the same node, ×, Escape or an outside click. Escape restores focus to the node. The card floats over the path, positioned above or below the selected node to fit the viewport. Opening and closing it leaves path geometry and page scroll unchanged. Card entry uses a short eased fade/scale and dismissal fades out; controls use eased press/hover transitions, respecting reduced motion. Selection is temporary, not saved progress.

Jump to current lesson returns to the unfinished saved exam or set, even after browsing another day, and focuses its node. If no unfinished activity is saved, it selects the first unfinished set, then the first unfinished day challenge. It does not start a test.

`lemmas/roadmap.js` is a pure view/model layer; rendering never writes progress. `lemmas/roadmap.css` is scoped to the map. Study cards, answer content, pronunciation and quiet answer feedback retain their existing presentation and behavior.

## Restored testing mechanics

New batch, day and context tests require a perfect full pass. After a pass with mistakes, repair misses unaided and then complete another full shuffled pass. All five ten-word batches lead to the original fifty-word recognition test. Finishing the last set offers the day challenge. Existing free navigation and optional context entry remain; the map does not impose new gates.

New flows use version 6 and new assessments use rule 2. Version-4 flows migrate without changing their full-pass rules. Unfinished version-5/rule-3 attempts keep their draft, feedback, question position, queue and scores, but adopt full-pass completion. Completed rule-3 results stay intact as historical results. A version-5 set previously marked done after its last typed batch returns to set-ready so the recognition test is available; that batch's result is preserved. `previousPractice` retains a complete snapshot when this migration is needed; `previousProgram` continues preserving the earlier schedule migration. Recovery data is retained in the saved payload, not exposed as a new in-app restore action. No saved progress is deleted.

SRS, content expansion, separate form/context mastery, and integrated new second-pass teaching remain paused. Timed sessions and further gamification need a separate design decision.

## Preview

Open http://localhost:5173/lemmas/. Use a guest profile for scored test experiments; leave any existing account conflict unresolved unless you intend to choose a copy.

1. Tap a set node: inspect its five batch markers, then Resume lesson to reopen the saved activity. Return with Your days. Close details with Escape and confirm focus returns to the node.
2. Browse another day, then use Jump to current lesson to return to the saved activity’s node. Inspecting other nodes must not change the saved activity.
3. Select Day 12: the banner should show words 751–900 and two assessment nodes. Day 13 should show 151–300.
4. In a disposable batch, miss one question, repair it, and confirm a new full pass is required. After five batches, expect the recognition test.
5. Check narrow width: the day strip scrolls within itself, every path node stays in the page, and Tab/Enter still reach the controls. Reduced motion should disable movement.

Regression checks cover real completion states, all-day jump access, alternating day membership, saved-activity resume, immutable rendering, restored full-pass behavior, retained completed preview results, migration recovery and account snapshot validity. Assessment provenance extends the December 5 record in `visual-roadmap-audit.json`.

Verification: all 480 tests pass with `npm test -- tests/*.test.js tests/*.test.mjs perlingo-challenge/tests/*.test.mjs`. Content checks, changed-module syntax checks and whitespace checks pass. Browser inspection verified desktop styling, 390px containment without page overflow, alternating Day 12 membership, opening Set 2 at its saved learning position, and returning to the map. No scored answers were submitted in an existing user profile. The final spacing/caption refinement also passed the focused roadmap tests.

Functional path follow-up: saved batch progress, keyboard dismissal/focus restoration, cross-day return and resuming the existing recall feedback were verified in the in-app browser without submitting answers. The lesson card fits a 390px viewport. Learning rules and the existing visual palette are unchanged by this follow-up.

December 6 motion refinement: removed the 300px expansion and automatic scroll on inspection. Browser checks confirmed stable node positions through opening/dismissal and a contained floating card at 390px. Focused roadmap/restart tests and syntax checks pass.

Highlight refinement (approved for local commit): removed the detached green rings for current and selected nodes. Current lesson remains identified by its color and next-step label; selection brightens the inset face border. Keyboard focus keeps a compact, distinct outline. The prior roadmap was committed as `c280e2742e`; completion celebrations and animated path advancement are the requested next task, not implemented yet.

F2 follow-up: five compact markers show actual batch completion below each set. Fresh progress plays a one-time animation on return to the path, with fixed node geometry and reduced-motion support. [Scope and verification](f2-path-progress.md).
