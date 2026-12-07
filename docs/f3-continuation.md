# F3 · Open the next lesson card

Implemented locally for review; uncommitted and unpublished. F1 and F2 are committed. This replaces the earlier direct-next-activity F3 prototype.

Completion screens offer Continue, which returns to the roadmap. After F2’s progress animation finishes, the existing highlighted next lesson’s detail card opens automatically. The learner still clicks Start lesson, Next batch, Start recognition test or the relevant resume action. Opening the card does not advance or save learning progress.

This applies only to the transient fresh-completion return. Ordinary roadmap visits and reopened results do not open a card automatically. It uses the roadmap’s existing highlighted node in the selected day, including optional context practice; there is no new cross-day routing or automatic lesson launch. When no next node exists, no card opens.

Pointer, keyboard or wheel interaction during the animation cancels automatic opening. Leaving/rerendering the view also cancels it. Reduced motion opens the card without waiting for animation. Existing floating-card placement keeps the path fixed and fits the card to the viewport. Completed batches advance only on an explicit Next batch click; the fifth batch’s card offers Start recognition test. Other saved learning/test positions, grading, full passes, sound and pronunciation are unchanged.

## Preview and verification

Open http://localhost:5173/lemmas/continuation-preview.html. Sample fixtures use the completion renderer, roadmap and path animator without reading or writing course progress.

- Select Batch or Set, then Continue. Watch progress update and the highlighted card open; the lesson should not start until its button is clicked.
- Select Ordinary path visit: the card stays closed.
- Enable Reduced motion and repeat; the card opens without the animation wait.
- Interact during the return animation to prevent the automatic opening.

All 492 tests pass, including callback cancellation, reduced-motion completion, fresh-return consumption and explicit batch advancement. In-app browser checks verified batch and set return, automatic card opening, explicit lesson start and ordinary visits. The isolated preview does not submit answers in the user’s saved profile.
