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


### Approved course motion (December 13, 2026)

The first twelve motion-review interactions are integrated into `/lemmas/`: lesson entry, return to the roadmap, day navigation, whole-card word and question transitions, stage changes, answer feedback, example and translation changes, and lesson-detail panels. Incoming views retain their final layout throughout the animation; departing cards are isolated overlays. Starting a batch test has its own upward card entrance and coordinated Felt sound.

Lesson entry and test start use Felt; roadmap navigation uses Felt swoosh; word/question/stage changes use Light swoosh. Answer feedback and lesson panels retain their original sounds; examples and translations are silent. Sound follows the app toggle and stops for speech or overlays. Reduced motion, interrupted navigation and hidden tabs settle cleanly. The 33-entry `/lemmas/motion-review.html` page supports replay, local verdicts and notes; later entries remain for individual review before integration.

Verify lesson entry and return, Next/Previous across differing word layouts, batch-test start and consecutive questions, correct/incorrect answers, example/translation changes, and opening/closing lesson nodes. Check sound off and reduced motion. The working-tree suite passed all 536 tests before this commit; unrelated retention-trial changes remain outside this commit.
