# Case 09: The reversed reveal switch

## Learn
checkbox.checked and element properties

## The mystery
A fictional access-code demo reveals text when unchecked. Align its behavior with its label.

## Predict
Does the current checked branch match “Show the fictional code”?

## Understand
checked is the current boolean property, unlike a checkbox’s initial HTML checked attribute. A ternary chooses between two values. Changing input.type affects presentation only; masking does not encrypt or secure the underlying value.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/09-the-reversed-reveal-switch/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Map checked to visible text and unchecked to password masking.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Map checked to visible text and unchecked to password masking.
3. The reference uses `checkbox.checked ? 'text' : 'password'`. Explain the operation before copying it.

## Extend
Add an accessible state description and explain why masking is not a security boundary.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
