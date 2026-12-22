# Case 10: The below-zero supply crate

## Learn
state invariants and shared rendering

## The mystery
Removing a supply should never produce a negative quantity.

## Predict
What state rule should hold even after repeated removal clicks?

## Understand
An invariant is a rule that must stay true across every action. Here quantity is always nonnegative. Both buttons use one render function so the displayed value follows the same state. Test repeated decrement at the boundary as well as a normal increment.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/10-the-below-zero-supply-crate/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Enforce the minimum in the state update, not only in the appearance of a button.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Enforce the minimum in the state update, not only in the appearance of a button.
3. The reference uses `Math.max(0, quantity - 1)`. Explain the operation before copying it.

## Extend
Add a capacity of five, disable unavailable actions and keep the invariant in JavaScript.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
