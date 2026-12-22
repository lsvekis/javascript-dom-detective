# Case 14: The unhelpful validation message

## Learn
field errors, aria-invalid and focus

## The mystery
A signup form reports an error but points at the wrong field. Make the next action obvious.

## Predict
Does focusing the name help someone fix an invalid email?

## Understand
Validation feedback must identify the field, explain the repair and preserve entries. This teaching pattern checks a limited sample-email format, not every valid email address. novalidate lets the example demonstrate its own feedback. Real systems must validate on the server as well.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/14-the-unhelpful-validation-message/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Focus the invalid email field, whose error is associated through aria-describedby.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Focus the invalid email field, whose error is associated through aria-describedby.
3. The reference uses `if (!valid) email.focus();`. Explain the operation before copying it.

## Extend
Validate the name too, focus the first failing field and keep separate associated messages.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
