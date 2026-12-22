# Case 02: The stuck star counter

## Learn
let, numeric state and repeated events

## The mystery
The observatory records one star forever. Make every click count.

## Predict
What should three clicks display? Why does resetting to one fail?

## Understand
let permits reassignment. += 1 adds to the current number. The callback closes over stars, so the value survives between clicks. The output element displays a string representation, while the state itself remains numeric.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/02-the-stuck-star-counter/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Increment the existing number instead of resetting it to one.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Increment the existing number instead of resetting it to one.
3. The reference uses `stars += 1`. Explain the operation before copying it.

## Extend
Add a Reset button that resets both the number and the display.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
