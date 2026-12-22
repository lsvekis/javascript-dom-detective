# Case 16: The task list that lost its controls

## Learn
createElement and event delegation

## The mystery
New packing tasks appear, but the remove control works only when its outer edge is clicked.

## Predict
Will an existing list listener receive clicks from rows created later?

## Understand
Create elements for structure and use textContent for user values. Append each new row to the existing list. A delegated listener on the list also receives events from future rows. Deriving count from children avoids a second count variable drifting away from the DOM.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/16-the-task-list-that-lost-its-controls/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Delegate removal through closest so a nested label still reaches its button.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Delegate removal through closest so a nested label still reaches its button.
3. The reference uses `event.target.closest('button[data-remove]')`. Explain the operation before copying it.

## Extend
Add completion checkboxes and filters while preserving the delegated remove behavior.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
