# F4 + F6 · Coordinated reward choreography

Approved and committed as `88209db904`; unpublished. [F5 verification and follow-up fixes](f5-verification.md) are complete and approved. The user rejected F4’s simple chimes and requested sound and animation be designed together. This replaces that pass and combines F4 with F6. F3 remains committed as `f832c9b5d1`.

## Sequence

- Completion: the medal winds up, springs upward, compresses on landing and settles. A pitch rise leads into a low impact with woody mallet tones and glassy overtones. Set/day rewards use a gold medal and a fuller score; batch rewards use green.
- Results: heading and copy arrive first, then the actual word count and first-try result roll into place on separate musical beats. Batch tiles enter in sequence; the newest marker bounces on the final reward beat. Screen readers get the final score rather than intermediate counts. Original scores, partial-pass qualifiers and full-pass rules are preserved.
- Continue: returns immediately to the roadmap. A small check token drops onto the completed node; progress and the forward trace animate, then the next node responds and F3 opens its card. The node coordinates remain fixed. Starting/resuming still requires a click; no new day-routing rules are introduced.

Shared beat constants in `reward-timing.js` coordinate the Web Animations sequence and Web Audio score: completion landing at 0.28s, word count at 0.72s, score at 1.02s, batch payoff at 1.34s; path landing at 0.38s and next-node response at 1.55s. The day reward now unfolds laurels and reveals a final star at 1.72s with a held C-major chord, ending around 2.5s. The agreed melody family is batch C5–E5–G5–C6 (unchanged), set C5–D5–E5–G5–C6, and day C5–D5–E5–G5–B5–C6. The day’s final high C arrives simultaneously with the lower C-major chord, rather than preceding a separate chord. Set has a slightly longer final sustain than batch; day sustains longest. Visual choreography remains as previously reviewed. Continue and other controls remain usable throughout. The synthesizer compensates for short audio-unlock delay and skips an unlock delayed more than 250ms, rather than playing an out-of-time reward. This is a coordinated schedule, not a guarantee of sample-accurate audio/display synchronization on every device.

All sound is originally synthesized locally, with no downloaded sound assets or new dependencies. The same saved `answerSound` preference controls rewards and existing automatic answer feedback. A quiet footer toggle is available outside tests. Navigation, mute, pronunciation, dictation, search, hiding the tab and page exit stop reward audio. Completion cleanup restores final numbers and cancels motion. Reduced motion skips the animated score/medal/path sequence and uses one short sound when sound is enabled. Explicit Listen remains available with Sound off. Existing pronunciation, answer cues and French Thomas preference remain unchanged.

The reference is [Ambrose Yu’s Duolingo sonic-identity case study](https://ambroseyu.com/work/duolingo-sonic-identity), including its session-end example and shared instrumental palette. [Duolingo’s animation write-up](https://blog.duolingo.com/world-character-visemes/) describes timing sound and animation together and responding to interrupted interactions. These informed the approach; no Duolingo media, melodies or characters are reused.

## Preview and verification

Open http://localhost:5173/lemmas/sound-preview.html. Enable Sound, choose Set (or Batch/Day challenge), watch the full reward, then Continue to follow the path handoff. Repeat with Sound off and Reduced motion. Try Continue before the reward finishes and Ordinary path visit during the path animation: no delayed reopening or stale sound should occur. Sample progress never reads/writes your course. Initial preview loading is silent. The older completion-only preview also uses the new motion, silently.

All 500 tests pass, including shared audio/visual beats, final-score restoration on cancellation, reduced-motion behavior, sound muting and delayed-unlock cancellation. Browser checks verified desktop and 390px completion/path/card layouts, rapid interruption, reduced motion and no console errors. User listening and visual review approved the final melody family. This is not claimed to match Duolingo’s production polish.

Day refinement verification: 11 focused sound/motion/summary tests pass, including an ascending melody and tonic-resolution regression. The earlier 500-test full-suite result predates this focused refinement.
