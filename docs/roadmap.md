Published December 13, 2026: Sites version **49** includes the day-switch responsiveness and disappearing-ghost fixes. Application commit `06b004496f` maps to Sites source `7985137327e589978ba46f4a3d1ba9e30f5b2f06`; deployment `appgdep_6b1f8f9ca7ac8191a39c76e5b3bf7ccb` succeeded. Ten focused tests and the production build passed. Public audience, custom domain and environment revision 2 retained.

December 13 day-switch fix (published in version 49): the departing roadmap hides its stationary sidebar/header controls, so the newly selected day appears immediately. Day controls remain interactive during path travel, allowing another selection to interrupt it. Existing slide timing and sounds are preserved. Departing days now reach zero opacity at the end of their 480ms slide, preventing a stationary ghost while incoming content finishes. Ten focused navigation/course-motion tests pass; browser verified rapid Day 2 → Day 3 selection and settlement without console errors.

Published December 13, 2026: **Sites version 48**, deployment `appgdep_6b1f84a088888191a68194c64250379c`, succeeded. GitHub application commit `1d041829fe` maps to Sites source `ebbdeac47d5764d0a9e065b397749228e49bfe0e`. Includes the 30-day retention trial, reviewed motion/control refinements and finalized audio mix. Public audience, custom domain, external pronunciation audio and environment revision 2 retained. Production build and 39 final audio checks passed; prior full integration suite passed 538 tests. This supersedes earlier local-only/uncommitted/publication-pending notes below.

December 13 release: user approved commit, push and publication of the finalized audio mix and all previously committed retention/UI changes. Tap +250%, other non-spoken cues +150%, speech −20%, with Felt ending tones an additional +50%. Publication is in progress; earlier local-only/uncommitted notes below are historical.

Committed all approved local changes as `98f2d5ef42` on December 13 (538 tests and content checks passed). Nothing pushed or published. Follow-up audition: Tap gain is 250% higher than the committed baseline (3.5× gain); all other non-spoken audio is 150% louder (swoosh air and tonal layers, correct/incorrect cues, completion/progress melodies). All Lemmas spoken playback (recordings and device fallback) is 20% quieter. Felt’s ending tonal trails have an additional 50% gain increase; its swoosh and low body tone retain the current levels. Pitch and timing are unchanged. This volume adjustment remains uncommitted. Refresh the app or motion review to compare.

December 13, 2026: all current local retention and UI changes are approved for commit, including the 30-day review trial, Tap/control integration, usage-sentence clipping fix and verb focus refinement. Earlier uncommitted/review-only notes below are historical; no push or publication is authorized. Further transition redesign is paused.

# Current task — thirty-day retention trial

User selected thirty learning days of fifty words, with flexible calendar pace and ongoing reviews replacing the fixed second pass. Implemented locally for review: [scope, migration and testing](thirty-day-retention.md). Trial defaults are ten-word review batches, a suggested thirty-word daily goal and 1/3/7/14/30-day intervals. Full-pass and recognition tests retained. All 511 tests and content checks pass; sample browser flow verified. No commit/publication. Context skill tracking, new forms and richer retention reporting remain future work.

# Current focus — retention, December 7

User requested publication first, then a return to retention. Approved application source `558100452f` is pushed and published as Sites version 47. F series and stopwatches are complete. Next: define real-date reviews and overdue carryover while preserving existing full-pass/recognition tests and the twenty-day roadmap. Proposed first scope: one Review today entry, ten-word review batches, individual due dates and honest first-attempt results. Daily workload, intervals and overlap with second-pass days remain design decisions, not implemented behavior. Context/form expansion and post-program reporting remain later tasks.

# Completed — simple lesson stopwatches

User selected elapsed-time stopwatches instead of session goals/appointments. Implemented and approved for commit; see [behavior and testing](lesson-stopwatch.md). No next implementation task selected. F series remains complete. Appointments, countdowns and other commitment systems remain future ideas; SRS/content stays paused.

# F series — rewarding lesson experience

F1 is committed as `699d1dff32`. F2 is committed as `0e078a7542`. F3 is committed as `f832c9b5d1`. F4 and F6 are approved and committed together as `88209db904`. F5 verification and its two fixes are complete and approved for commit on December 7, 2026. The F series is complete. The interactive roadmap and highlight cleanup are committed. Full-pass and recognition mechanics remain in place.

- **F1 · Completion celebration — committed baseline.** Animated completion screen with actual lesson results, honest first-try scores and batch/recognition status. [Behavior and preview](f1-completion.md).
- **F2 · Path progress animation — committed.** One-time batch/node completion motion, progress updates and next-step cues without shifting the roadmap. [Behavior and preview](f2-path-progress.md).
- **F3 · Open the next lesson card — committed.** Continue returns to the roadmap; after its progress animation, the highlighted lesson card opens automatically. Starting/resuming still requires a click. [Behavior and preview](f3-continuation.md).
- **F4 + F6 · Sound and reward choreography — committed.** One finish-to-path sequence: medal anticipation/landing, rolling results, batch payoff and a path token, with a shared musical score. Shared mute, cancellation and pronunciation behavior retained. [Audition and checks](f4-sound-design.md).
- **F5 · Polish and verification — approved.** Full suite/content checks passed; desktop/mobile, muted/reduced-motion handoffs, recognition, restored results and saved attempt/mute restoration checked. Fixed restored medal appearance and hidden-tab callbacks. [Verification record](f5-verification.md).

- **F6 · Merged into F4 above.** The user requested that motion and sound be designed together. The coordinated reward work is approved and committed; F5 is also complete and approved.

Later ideas, not yet specified: timed sessions/commitments and further gamification. SRS, additional forms/context work and post-program retention remain paused. Smooth, satisfying motion and clean, functional UI are ongoing requirements.

# Current focus — December 6, 2026

User redirected work to an inviting visual learning roadmap, inspired by Duolingo’s path. Local implementation adds raised nodes, chapter banners, progress states and responsive navigation. Full-pass and recognition testing are restored; twenty-day grouping retained. [Scope and preview](visual-roadmap.md). SRS/content expansion is paused. The user clarified the next task as functional path interactions: node details, batch progress, resume and return to the current lesson. These are implemented locally with the existing styling retained. Approved for a local commit on December 6; not published. The earlier plan below is historical.

# Current Lemmas work — December 5, 2026

The user selected a twenty-program-day retention redesign. Step 1 is implemented locally for review: ten sequential 150-word learning days, ten alternating recall days, finish-after-repair batches, optional day/context practice and preserved progress/recovery. [Scope and preview](twenty-day-program.md). Not committed or published. Next: real-date review queue; then separate context tracking and integrated second-pass batches. Timers/gamification remain later design work. Earlier plans below are historical and do not supersede this selected task.

# Perlingo roadmap

The current Lemmas product ideas are recorded below as tentative future work. E1–E3 retain the earlier workstream backlog; C and D retain implementation history. The user authorized continuous curriculum work using the established source-comparison method; individual content batches do not require separate approval. User approval still precedes each commit. Keep this file and the relevant specifications current with implementation.

## Lemmas product ideas — October 29, 2026

Status: user brain dump for possible future work, not an implementation commitment or an ordered backlog. These notes concern `/lemmas/`; the older Learning/Challenge plans below do not define the current app. No feature changes are implemented by this note. This chat is an ongoing idea notebook while the user works through Day 1 on their own account. Capture additions as notes; begin implementation only when the user explicitly chooses to execute an idea.

- **Distinguish similar words more clearly.** Some short English definitions are so similar that the learner has to look up the differences elsewhere. Where accurate and useful, add a concise register or usage cue, such as `(formal)`, to distinguish the taught sense. Keep definitions shown during tests short; do not put comparison lessons into test prompts. Do not invent distinctions or label one synonym formal merely to make the answers different.
- **Teach useful contrasts on the learning card.** Explain how a word differs from nearby synonyms or easily confused words, with concise contextual examples where helpful. The user encountered these questions during Day 1: empezar / comenzar; obtener / lograr / conseguir; pensar / sentir / creer; aquel / ese / este; dejar / salir / irse; tras / después / luego, possibly entonces; ser / estar; por / para; aún / todavía; saber / conocer / entender / comprender. The user expects there are additional Day 1 contrasts they have not yet noted. These are examples to investigate, not an exhaustive list, a claim that each group contains synonyms, or a requirement to explain every obvious distinction. Prioritize contrasts that prevent real confusion; check the taught senses and source evidence before authoring.
- **Explore contextual grammar help separately.** The user would like more grammatical help in general, but the content scope and interaction are undecided. Preserve the app’s clean, minimalist design: useful help in context, without permanent explanatory clutter or unnecessary controls. Any proposed design should fit the existing [learning-chunk guidance](learning-chunks.md).
- **Potential future task · verb formation explanations.** Explore optional irregular-stem notes, worked examples and usage comparisons for the conjugation reference. Review the language and try the design with learners first.
- **Explore grammar modules.** Dedicated grammar modules could be a future addition alongside contextual help. This is an early idea only: topics, structure, exercises and integration with the vocabulary course are undecided.
- **Test noun gender.** Add grammatical-gender practice for nouns as a possible future feature. Exercise format, placement in the study flow, and scoring are not yet decided.
- **Wrap keyboard navigation in lemma search.** In Cmd+K search results, Arrow Down on the last result should wrap to the first, and Arrow Up on the first should wrap to the last. Implemented and published in Sites version 41 on October 29; both wrap directions and retained input focus verified locally.
- **Keep collecting small ideas.** Add subsequent observations here as the user encounters them; do not treat the list as authorization to implement everything.

Follow-up: the user explicitly selected first-day test ambiguity for execution. The [Day 1 prompt audit](lemma-day1-recall-audit.md) remains an unapproved local prototype, now paused in favor of [meaning/construction research](lemma-day1-contrast-research.md); broader teaching comparisons, grammar modules and gender testing remain ideas. The primary-source follow-up is complete for the 31 previously frozen-only contrast groups; defining exact test cues and checking their permissible answers is the next phase. Cmd+K improvements were handled separately by the user.

## E task list — handoff October 19, 2026

Work on E1 first. E2 and E3 are deferred until the owner resumes them; listing
them here does not authorize implementing the whole backlog.

| Task | Scope | Remaining work / acceptance criteria |
| --- | --- | --- |
| E1 | Curriculum accuracy (formerly D4) | Audit the 16-unit draft against sources; resolve evidence gaps, meanings, forms, accepted answers, component explanations, sentence naturalness and reuse permissions. Follow [content maintenance](content-maintenance.md), [course authoring](course-authoring.md), and [learning chunks](learning-chunks.md). Fix related entries together, add regression checks, and keep evidence honest about its scope. Deliver bounded local batches with specific preview steps for owner review. Independent linguistic review is optional additional assurance. |
| E2 | Installable app / iOS delivery (remaining D2) | Compare PWA, wrapper and native options, then agree on scope before implementation. Validate installation, standalone navigation, updates, account persistence and any promised offline behavior on iPhone. Domain and HTTPS are already complete. |
| E3 | Audio follow-up (remaining D1) | Test published Azure playback on the phone, including region/voice changes, interruptions, caching and failed-recording fallback. Continue listening review with explicit coverage records; file existence and checksum checks do not certify pronunciation. Correct confirmed issues with new immutable audio paths and matching manifests. Budget alerts remain unconfigured; revisit the $5/month hosting target when this work resumes. Recording-matched/regional IPA remains deferred, not an acceptance requirement. |

E1 local progress: [five noun-number comparisons](evidence/e1-noun-number.md) completed for units 09, 12 and 15; Spanish singular alternatives and French sense-specific notes were approved by the owner for a local commit on October 19, 2026. Publication and full-course certification are not claimed.

### Handoff baseline

- Production: https://perlingo.app, Sites version 14. Azure is the selected provider; 54,784 recordings are hosted and checksum-verified. The previous release passed 129 tests.
- Azure is upgraded to pay-as-you-go with Basic support. ElevenLabs Starter is cancelled effective November 19, 2026; Google TTS is disabled. Google sign-in remains configured. See [hosting and costs](audio-hosting.md).
- D3 is complete within its documented scope. Long-duration automatic session soak is not claimed; it is not a blocker for E1.
- GitHub `main` is pushed through `cf265228`. This E-list documentation handoff accompanies the subsequent owner-approved local E1 commit; it has not been pushed or published.
- Preserve minimalism, quiet feedback, French Thomas fallback, shared approximate IPA, existing progress and the current release workflow. Future publications must use the lightweight Sites checkout described in [audio hosting](audio-hosting.md), not the large development Git history.
- Start E1 by inspecting current evidence and validation gaps, then complete one bounded accuracy batch locally. Read repository instructions first. Do not commit, push, publish, or incur new service costs without applicable owner approval.

| Task | Scope | Status |
| --- | --- | --- |
| C1 | Content foundation and small pilot: structured meanings, forms, grammar links, provenance, review metadata, validation, local inspection | Committed as `b66d4aa`. Three existing concepts migrated. Independent linguistic review remains pending. |
| C2 | Contextual details overlay plus selection inside a chunk; display conjugations and explain individual words | Committed as `db63ea1` for the C1 pilot. Legacy entries show phrase notes and explicit gaps. Combines B3 and remaining B4 |
| C3 | Expand vocabulary, constructions, and sentences using the C1 structure and review process | Full 16-unit content draft authored, including 384 new examples per language, contrast/transfer modes and sourced reference-form tables. [Actual counts and evidence limits](course-authoring.md). Foundation’s 114 checks are retained; new scoped comparisons and local issue capture/export are implemented. Full evidence coverage, component analyses, sentence/reuse review and proposed mastery progression remain pending. No release approval is claimed. |
| C4 | AI follow-up conversation | Removed at user request. No chatbot, OpenAI backend, or API-key setup remains in the app. A different AI integration may be explored later; no replacement is selected or implemented. |
| C5 | Restrained animation and reduced-motion support | Implemented and user-approved: brief overlay entrances, typed-answer feedback fade, and button color transitions. OS/browser Reduced Motion disables all added effects. See [motion behavior](motion.md). |
| C6 | Subtle flashcard surface for learning and recall | Implemented and user-approved: warm paper shading, fine border, rounded corners, faint shadow, and responsive inset spacing. See [visual treatment](flashcard-surface.md). |
| C6.1 | Simple learning-card navigation and motion | Implemented and user-approved: Right/Down next, Left/Up previous, directional card entrances, reduced-motion support, and an explicit ready screen before recall. Custom focus tour removed; recall unchanged. See [controls](keyboard-navigation.md). |

Completed earlier: B1 quiet pronunciation and B2 contextual learning-chunk popovers. B4 is partially implemented through chunk selection; individual word selection within a chunk is C2. C1 stores selected word forms, not complete conjugation tables. No external content API, AI generation, import at scale, or new teaching content is introduced by C1.

Published: promote the full course to the default route, preserve existing course progress, and move the main-screen content-quality notice into Settings → About. Legacy starter access is explicit at `?pack=starter`. Included in production.

Published SRS: app-days with 4 → 32 → graduate scheduling, review misses reset to +4, one attempt per review, perfect full rounds for new material, and a 108 planned-answer cap with reviews prioritized. Unfinished days resume from browser-local storage. See [spaced review](spaced-review.md). Included in production.


## C-series implementation history (2026-10-19)

C7 and C7.5 are committed. C8 and the settings/reporting improvements are committed as `ef9cceb`; live authentication and report delivery are configured, with the remaining validation limits below. C9 swipe navigation was withdrawn after the user reported unreliable behavior on iPhone; fixed mobile controls are user-tested and published in version 11. Remaining work is organized as D1–D4 below. Work on one agreed task at a time; the ordering below is a proposal, not authorization to implement the entire backlog.

| Task | Scope | Next decision / acceptance criteria |
| --- | --- | --- |
| C7 | Answer feedback: a short chime after each submitted recall answer, followed by pronunciation of the correct answer; simple correct/incorrect animation | Implemented locally: original quiet synthesized cues, then the taught translation through the existing voice player; saved Settings sound toggle and post-submission pronunciation replay and Quick meaning/Pronunciation/Grammar help on the revealed correct translation, submission-only correct/miss motion, reduced-motion support, and cancellation on navigation/mute/page hiding. Scoring/SRS unchanged. 94 tests and content checks pass. Committed as `e471bed`; included in the approved release package. See [behavior and testing](answer-feedback.md). |
| C7.5 | Restart the entire unfinished app-day | Implemented locally: confirmation, frozen-plan replay, rollback of completed review scheduling/journal entries, and saved checkpoints. Preserves earlier days and optional practice history. Legacy days with already-completed reviews and no checkpoint are excluded. 97 tests and content checks pass; committed as `9ffc5b6`; included in the approved release package. See [restart behavior](spaced-review.md#restart-day-c75). |
| C8 | Optional sign-in and saved/synchronized progress | Google/Apple-only local UI with PKCE callbacks, persistent sessions and existing sync/conflict protection. 117 tests pass. Google credentials and local redirects configured; Google enabled for testing. Google login verified on the existing account; email login disabled. Apple configured and enabled; Apple login, phone/computer sync, conflict recovery and forced refresh subsequently passed in D3; long-duration automatic soak not claimed. Cleaned settings, official provider buttons, private admin report inbox and email notifications are implemented. Live report delivery to reports@perlingo.app and forwarding to the owner were verified. Committed as `ef9cceb`; frontend included in the approved release package. See [setup](accounts.md). |
| C9 | Mobile usability and consistent pronunciation audio | Both swipe experiments removed after iPhone feedback. User-approved update: fixed bottom labeled navigation on screens up to 600 px; native scrolling, safe-area padding and unchanged desktop controls. Double-tap zoom is suppressed while pinch zoom remains available. 117 tests pass; user tested the iPhone preview and approved commit, push and publication on 2026-10-19. See [trial](keyboard-navigation.md#fixed-mobile-controls-local-trial). Audio comparison continues as D1. |
| C10 | Custom domain and eventual iOS app | Planned scope renamed D2 below; not implemented. |

Publication history: Sites version 9 published commit `c1c1c98`, including C7 feedback, C7.5 restart, C8 accounts/settings/reports and the experimental C9 swipe strip. Version 10 (`6af5b43`) removed only the swipe feature and retained those earlier improvements and production authentication redirects. 117 tests pass. Those account checks were subsequently completed within the D3 scope below.

Sites version 11 published commit `b214e6c`: fixed mobile Previous/Next controls, safe-area spacing and double-tap zoom suppression with pinch zoom preserved. Both swipe experiments remain removed. All 117 tests and syntax/content checks passed.


## D-series history (remaining work moved to E above)

These IDs replace the four next-step workstreams discussed on 2026-10-19. They do not authorize implementing or publishing the whole backlog. Suggested execution order: D3 account verification first, then D1 audio; D2 and D4 remain separately scoped work.

| Task | Scope | Status / acceptance criteria |
| --- | --- | --- |
| D1 | Consistent pronunciation audio | Compare recorded/pre-generated Spanish, French and German voices for pronunciation quality, coverage, licensing, cost, caching and fallback behavior. Local inventory/comparison complete: 8,200 playable texts / 98,868 characters; [options and listening gate](pronunciation-audio.md). Accuracy-first selection reopened: reviewed recordings recommended, with Azure/ElevenLabs/Google shortlisted for a controlled audition; local audition complete with 90 playable clips (36 Azure, 18 ElevenLabs, 36 Google) and account setup complete. Owner listening selected Azure; ten-region Azure generation and local playback are complete (54,784 masculine/feminine recordings), with minimal per-language region and voice selectors. No Auto/device-default choice. Regional IPA rules were removed at the user’s request; shared baseline guides remain. Recording-matched IPA is deferred ([scope](regional-ipa.md)). Local UI refinement simplifies the pronunciation picker and Settings. The owner approved commit/push/publication on 2026-10-19; GitHub commit `66f5963f` is saved; Sites upload failed. Separate Azure Blob audio hosting now has all 54,784 recordings checksum-verified; a lightweight Sites checkout avoids the large source history. Sites version 14 published successfully on 2026-10-19 with external Azure audio. Listening review of the full library remains pending; see the pronunciation document for scope and validation. Preserve quiet feedback and the French Thomas preference in the existing browser fallback. |
| D2 | Domain and app delivery | perlingo.app is registered on Cloudflare and report email forwarding works. Custom-domain app hosting is live with active HTTPS. Evaluate an installable web app/PWA versus native or wrapped iOS delivery next; neither is implemented. |
| D3 | Account verification and readiness | Completed provider sign-in, phone↔computer sync/conflict recovery, recovery export, restart/sign-out isolation and real forced token refresh. Google audience is In production with verified published branding. Long-duration automatic soak is not claimed. |
| D4 | Curriculum verification | Complete remaining source checks and content review across the 16-unit draft, including component analyses, sentence/reuse review and evidence gaps. See course-authoring.md and content-maintenance.md. Independent linguistic review is optional additional assurance, not a blocker to authorized local authoring. |

D3 completed within the [documented scope](accounts.md#d3-verification-checkpoint--2026-10-19): provider login, phone/computer resume, offline conflict choices, recovery export, phone restart, local sign-out isolation, real forced token refresh and isolated relational deletion rehearsal passed. A long-duration automatic-refresh soak is not claimed.

Authorized rollout 2026-10-19: approved pages committed/pushed and published as Sites version 13 (`ca63c71`); perlingo.app connected with active HTTPS and exact authentication return URLs. Google domain ownership verified, email/profile scopes declared, audience In production, and branding verified/published. Google sign-in and existing cloud progress restore passed on the new domain. D2 custom-domain hosting is complete; PWA/iOS evaluation remains future work.

Day 1 follow-up, October 30: the [250-card prompt draft](lemma-day1-prompt-draft.md) is ready for wording review after the primary-source comparison. It includes exact contextual acceptance proposals and flags sense selections requiring teaching alignment. Implementation remains pending user review; broader grammar and gender features remain ideas.

Day 1 draft accuracy recheck: the proposal now distinguishes equivalent selected uses, overlap worth explaining, and context-separated meanings. Practical tendencies are teaching guidance, not hidden rejection rules. The 250-card draft remains review-only; no runtime or grading changes were made.

The [external-audit reconciliation](lemma-day1-external-audit-review.md) corrects missing alternatives and contextual/form cues in the Day 1 proposal. Teaching alignment remains pending; row 18 is provisional because its disputed source restriction could not be independently retrieved. This is draft documentation/data only, with no runtime change.

Day 1 clarity is now **implemented locally for testing**, superseding the paused-prototype/draft statuses above. All 250 typed prompts use reviewed cues; exact alternatives apply on 76 cards. The pues source question is resolved, and all 250 teaching uses are aligned with compact Meaning & usage details (14 expanded/corrected main meanings). A teaching follow-up adds explicit comparisons for all 60 reviewed groups across their 212 member cards, including distinct-answer pairs; acceptance rules are unchanged. [Evidence, behavior and local testing](lemma-day1-local-preview.md). No commit or publication.

November 4 approved snapshot: the integrated mood accordion supersedes the earlier Meaning & usage and separate-guide UI proposals above. Main cards stay compact; More info carries sourced comparisons. Current implementation and keyboard behavior are documented in [Verb forms](lemma-verb-forms.md). Broader grammar explanations and noun-gender testing remain future work. Recording coverage is deferred. User approved committing the accumulated local changes; no push or publication was requested.

- December 11 local UI refinement: shared eased lesson/day/question/feedback motion, smoother control states and dialog/popover/disclosure transitions; stable selection-only roadmap renders, reduced-motion support and preserved reward choreography. Implemented for local review on top of the thirty-day retention trial; not committed or published.
- December 11 follow-up: user requires individual transition vetting. Added `/lemmas/motion-review.html` with 33 numbered sample entries, replay and locally saved per-entry verdicts/notes. Navigation/dialog fixtures are representative; shared motion/CSS and actual form, path and reward renderers are reused. User approval is pending for every entry; no commit/publication.
- Stronger-motion direction: user rejected the subtlety of the initial pass. Entry 01 now offers a full scene sweep with overshoot and staggered lesson content, using real sample roadmap/card renderers. Review-only proposal; other entries and course behavior unchanged pending individual vetting.
- Entry 01 paired-sound trial: shared timing with departure sweep, landing tap and finishing tone; local Sound toggle and interruption cleanup. User asked to design motion and sound together. Review-only; listening verdict pending before extending this direction.
- Entry 01 sound v4: user found three discrete cues insufficiently connected to the animation. Replaced them with continuous motion-shaped breath/elastic body and overlapping content tones, using shared easing/timing. Listening review pending; review-only.
- Entry 01 now has ten selectable synthesized sound directions on the same motion: Silk, Felt, Glass, Water, Rubber, Paper, Arcade, Magnetic, Stardust and Wood. Each selection replays the animation; user comparison pending. No course integration/commit/publication.

### Navigation review · December 11

User liked #1's stronger entrance motion; sound selection stays open. Review entries #2 (ordinary return to roadmap) and #3 (directional day switching) now have stronger scene transitions and coordinated continuous sound, with all ten textures available. Review-only; awaiting individual feedback, not integrated into the course. Replay, reverse day navigation, cancellation, reduced motion and listener cleanup are covered by focused checks. No commit or publication.

User requested the same testing experience as #1: #2/#3 now share its ten sound buttons, descriptions and automatic reset/replay on sound selection, replacing the texture dropdown. Motion and sound choices remain under review.

Navigation review correction: fixed #2/#3 nodes shifting at settlement by preserving their layout-centering transforms, and isolated #1's outgoing roadmap spacing from these samples. Added a regression check for transform preservation; user visual review remains pending.

### Lesson transition review 04–11 · December 11

User accepted #2/#3 animations and deferred sound decisions. Implemented silent review-only proposals for word and layout changes, question/stage handoffs, correct/correction feedback, usage examples and translation folding. Actual study cards are used where applicable; feedback is a fixed sample, not grading. Fourteen focused tests pass; browser exercised all eight samples without console errors. Individual review pending at `/lemmas/motion-review.html#word`; no course integration, commit or publication.

### Lesson review follow-up · December 12

User accepted motion #6–#11, requested whole-card movement for #4/#5, and clarified that new samples should still offer sounds. #4/#5 now move surface/header/content/controls together. All eight offer ten sound textures and automatic replay with interaction-specific timing. Final sounds remain undecided, including #1–#3. Review-only; no integration, commit or publication. Audio automation regression covers all 80 lesson/texture combinations; browser checked card movement, selectors, translation toggle and feedback without console errors.

### Review scope narrowed to 1–12 · December 12

User requested undoing the new #13–#15 proposals and focusing on #1–#12. Restored #13–#15's original control, roadmap and disclosure fixtures; removed their added sound controls and custom motion. #12 lesson-detail motion/sound and all #1–#11 work remain intact. Sixteen focused tests pass. Individual review and final sound choices remain open; no course integration, commit or publication.

### Focused sound direction · December 12

Selected #1 Felt. Draft #2/#3 Felt swoosh removes bass/tonal trails; draft #4–#7 Light swoosh is softer, higher and less full. #10/#11 are silent for now. Review options narrowed to relevant comparisons and choices tracked per sample. Seventeen focused tests pass. #8/#9 remakes and #12 rework requested; awaiting clarification whether sound only or motion too, so no rework of those three is claimed yet. Review-only; nothing committed/published.

### Sound-only remakes 8, 9, 12 · December 12

Clarification received: preserve animations, remake sounds only. Added three compact alternatives per sample: positive lift/bloom/drop for #8, gentle dip/brush/tap for #9, and air/pop/hinge for #12 with a shorter reversed closing cue. Prior focused selections remain; #10/#11 silent and #13–#15 original. Browser exercised all nine options and panel closing without console errors; eighteen focused tests pass. Listening review pending; no commit/publication.

### Rollback 8, 9, 12 · December 13

User requested restoring these three samples to before the recent expressive animation work, superseding their earlier motion acceptance and sound-remake request. Restored original feedback fixtures/shared entrances and roadmap detail opening/closing. Removed their sound choices and dedicated cue/panel modules. Other samples preserved. Browser checks and sixteen focused tests pass. No commit/publication.

Original sounds in preview (December 13): #8/#9 now call the unchanged app answer-feedback module at the production cue gain for the rising/falling two-note cues, without spoken pronunciation. #12 calls the unchanged reward-sound select cue when a lesson detail opens; closing stays silent. Replay triggers these sounds, and a shared session Sound checkbox supports muting. Selecting a sample does not autoplay audio. The restored original animations remain. Browser exercised Replay and mute without console errors; nineteen focused sound tests pass. Review-only; nothing committed or published.

Clarification (December 13, supersedes the animation rollback above): the user liked the newer #8/#9/#12 animations and meant to revert sounds only. #8/#9 again use their answer pulse/correction nudge and staged feedback/Continue entrance. #12 again has an anchored scale/lift entrance and contracting exit with ×, Escape and selected-node closing plus focus return. These pair with unchanged original app answer cues and the opening tap; panel closing stays silent. Browser checked both feedback actions and panel close/Escape without console errors; sixteen focused existing motion/audio tests pass. Review-only, uncommitted and unpublished.

Integrated review items 1–12 (December 13): the user authorized applying the reviewed motion to the app. `/lemmas/` now uses Felt for lesson entry, Felt swooshes for ordinary roadmap returns/day changes, and Light swooshes for whole-card navigation, next questions and stage changes. Question headers and day navigation stay anchored. Correct/correction feedback uses the reviewed pulse/nudge and staged entrance with the unchanged original answer cues and pronunciation. Lesson details use the scale/lift entrance and contracting exit with the original opening tap and silent closing. Example changes and translation folding remain silent. Shared sound controls mute movement sounds; reduced motion, hidden pages, navigation cancellation and deferred keyboard focus settle safely. Completion rewards retain their dedicated choreography; timer/draft/selection redraws do not trigger scene transitions. The review page remains available; items 13 onward are not newly integrated. Browser exercised entry/return, both card/day directions, differing card layouts, correct/revealed feedback, next question, stage handoff, real verb example changes and translation folding without console errors. All 532 tests and `npm run check` pass. Local integration only; no commit, push or publication. Try `/lemmas/?preview=retention` for isolated sample progress, or `/lemmas/` for the local app.

Transition geometry fix (December 13): removed the temporary app grid and forced 100% sizing that differed from the settled flex layout. Departing copies now live in an inert viewport overlay outside the shell, so they cannot trigger its :has(.course-study) dimensions or contaminate app queries. Incoming views retain their normal layout throughout travel; course transitions do not animate the parent height. Question bodies animate in place without transient wrappers. Resize, hidden-page and navigation interruption settle the destination. Browser measured identical incoming width/height/position during and after lesson entry (1000×459), card travel (1000×459), roadmap return and day changes (1040×1002); no console errors. Thirteen focused motion tests pass, including a regression for preserving stage dimensions during travel/cancellation. Sound selections unchanged. Local only; no commit or publication.

Next-question correction (December 13): reproduced the departing quiz paper covering the new prompt and incoming controls escaping the card. The question departure now has no duplicate background/border/shadow, both sides are clipped to the card/body area, and every body element travels the same pixel distance. The old question clears in 220ms before the incoming prompt starts; the existing Light swoosh uses the matching timing. Header/footer stay anchored and the normal incoming dimensions remain intact. Browser verified the corrected transition and restored answer focus with no errors; thirteen focused motion/audio tests pass. Local only; no commit/publication.

Whole-question cards and batch-test start (December 13, supersedes the content-only question transition): at the user’s request, next questions now move the complete quiz surface, header, prompt and controls as one card. Removed the temporary question-body clipping/background suppression; normal destination layout and isolated departing copies still prevent resizing at settlement. Starting recall from its introduction has a distinct upward whole-card entrance with a soft overshoot, coordinated with full Felt at dedicated timing; later questions retain the Light swoosh. Reduced motion, mute and cancellation use the existing shared controls. Review #6 mirrors whole-card movement; #7 Continue → Start recall auditions the start effect. Browser completed a real sample batch start and verified whole-card movement, stable 722×520 destination dimensions and answer focus without errors. Fifteen focused tests pass, including test-start classification, vertical card cancellation and finite sound automation. Local only; no commit/publication.


### Approved course motion (December 13, 2026)

The first twelve motion-review interactions are integrated into `/lemmas/`: lesson entry, return to the roadmap, day navigation, whole-card word and question transitions, stage changes, answer feedback, example and translation changes, and lesson-detail panels. Incoming views retain their final layout throughout the animation; departing cards are isolated overlays. Starting a batch test has its own upward card entrance and coordinated Felt sound.

Lesson entry and test start use Felt; roadmap navigation uses Felt swoosh; word/question/stage changes use Light swoosh. Answer feedback and lesson panels retain their original sounds; examples and translations now use Tap (December 13 follow-up). Sound follows the app toggle and stops for speech or overlays. Reduced motion, interrupted navigation and hidden tabs settle cleanly. The 33-entry `/lemmas/motion-review.html` page supports replay, local verdicts and notes; later entries remain for individual review before integration.

Verify lesson entry and return, Next/Previous across differing word layouts, batch-test start and consecutive questions, correct/incorrect answers, example/translation changes, and opening/closing lesson nodes. Check sound off and reduced motion. The working-tree suite passed all 536 tests before this commit; unrelated retention-trial changes remain outside this commit.


### Control previews 13–15 (uncommitted, December 13)

Approved course motion was committed as `b5b3c6c61d`; retention work remains uncommitted. The next review-only proposals are at `/lemmas/motion-review.html#controls`: whole-button press/release springs (#13), the same response on anchored roadmap controls (#14), and reversible disclosure unfolding (#15). Hover/focus is silent. Buttons offer Tap/Soft air; disclosures offer Soft air/Felt air. Sound selection replays the sample; mute and existing verdicts/notes remain available. These proposals are not integrated into the course.

Test #13 with clicks, held presses and keyboard activation; #14 with nodes and next-day controls (sample selection only); #15 with open/close, rapid reversal and Replay. Cancellation/reduced-motion tests pass, and browser checks exercised all three without console errors. Sound choices and visual approval remain pending.


### Tap and control integration (December 13, uncommitted)

The user selected Tap for #10, #11 and #13–#15 and authorized app integration. The local app now uses the original select tap for changing usage examples, toggling translations, ordinary button actions and opening/closing general disclosures. The same press/release springs and reversible disclosure fold are shared with the review page. Translation and example keyboard changes also tap; mounting a card stays silent. Hover/focus is silent, the existing Sound toggle applies, and hidden pages stop the tap. Navigation/answer/pronunciation retain their dedicated audio; node opening retains its existing single tap. The separately reviewed verb mood accordion remains unchanged. This supersedes the review-only and silent-example notes above.

All 538 tests passed. Browser checked the real app’s More and accent disclosures, word lookup, example selection, translation click and T shortcut with no console errors. Try `/lemmas/?preview=retention` for the app with isolated sample progress: Search → ser, choose a form, then toggle its translation; open/close More or the test’s accented-letter disclosure. README and Fieldwork synchronized; no new commit, push or publication.


Usage-example clipping fix (December 13, local): example changes retain natural container sizing, including sentence margins, and allow the full translated sentence to travel visibly. The departing example clears before the new example enters, avoiding overlapping text. Tap is unchanged. Five focused motion tests passed; browser verified the unclipped container during a real ser form change with no console errors. Uncommitted.


Verb keyboard focus refinement (December 13, local): while a chart is enlarged, its underlying keyboard-focus outline is suppressed; the enlarged chart retains the selected-form highlight. Closing the enlargement restores the ordinary focus outline. Browser verified both states during form-key navigation and Escape. The user is satisfied with the remaining transitions; further transition redesign is paused. Uncommitted.
