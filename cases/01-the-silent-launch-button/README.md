# Case 01: The silent launch button

## Learn
querySelector, click events and textContent

## The mystery
The station’s launch button clicks, but the announcement never changes. Connect the action to its visible message.

## Predict
Which text should change after a click: the button or the announcement?

## Understand
querySelector finds a DOM element by its CSS selector. #launch means the element with id="launch". addEventListener registers a callback for a later click. textContent replaces an element’s visible text. The callback should update the message; changing the button itself leaves the announcement stale.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/01-the-silent-launch-button/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Change the message element, rather than the button label.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Change the message element, rather than the button label.
3. The reference uses `message.textContent`. Explain the operation before copying it.

## Extend
Add a learner-name input and use its value in the announcement. Keep text insertion safe.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
