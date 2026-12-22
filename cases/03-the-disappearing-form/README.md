# Case 03: The disappearing form

## Learn
submit, preventDefault and form values

## The mystery
A greeting form tries to navigate away after submission. Handle the event as an app action.

## Predict
Which browser behavior must stop while your handler builds the badge?

## Understand
A form’s normal submit behavior can navigate. preventDefault tells the browser this app handles the submission. The form event also supports Enter from a field. .value reads a control’s current text; trim removes outside spaces. A fallback handles an empty name.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/03-the-disappearing-form/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Call preventDefault inside the submit handler.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Call preventDefault inside the submit handler.
3. The reference uses `event.preventDefault();`. Explain the operation before copying it.

## Extend
Reject an empty name with an associated field message instead of using a fallback.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
