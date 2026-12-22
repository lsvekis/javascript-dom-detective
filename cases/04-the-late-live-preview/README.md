# Case 04: The late live preview

## Learn
input events and string transformations

## The mystery
The poster desk should update while a visitor types, not wait for the field to lose focus.

## Predict
Which event gives feedback before a text field loses focus?

## Understand
input fires as the value is edited. change generally waits until an edit is committed, often when focus leaves a text control. toUpperCase returns a new string; it does not alter the field’s source value. This is a small example of separating input from a derived display.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/04-the-late-live-preview/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Listen for input so changes appear while typing.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Listen for input so changes appear while typing.
3. The reference uses `'input'`. Explain the operation before copying it.

## Extend
Add a title-case option and a labeled selector without changing the source text.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
