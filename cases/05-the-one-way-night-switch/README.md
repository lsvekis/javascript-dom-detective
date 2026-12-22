# Case 05: The one-way night switch

## Learn
classList.toggle and synchronized state

## The mystery
The reading room turns dark once and can never return to daylight.

## Predict
What should the second click do to both style and aria-pressed?

## Understand
classList represents CSS classes on an element. toggle adds or removes one and returns a boolean. Use that same boolean to keep aria-pressed synchronized. add only adds a class and does not provide the toggled state required here.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/05-the-one-way-night-switch/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Use toggle, which returns whether the class is now present.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Use toggle, which returns whether the class is now present.
3. The reference uses `classList.toggle('night')`. Explain the operation before copying it.

## Extend
Add a third high-contrast theme with a selector and test every state.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
