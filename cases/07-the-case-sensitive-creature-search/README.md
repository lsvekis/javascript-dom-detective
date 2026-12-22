# Case 07: The case-sensitive creature search

## Learn
filtering DOM cards and normalization

## The mystery
A search for CAT should find Cat. Fix the creature archive’s comparison.

## Predict
Will the current comparison find Cat when the query is uppercase?

## Understand
includes compares strings exactly. Lowercase both sides for a simple case-insensitive match. hidden removes a card from layout and the accessibility tree. Count what remains visible and define the empty search as showing all cards.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/07-the-case-sensitive-creature-search/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Normalize the query as well as each creature name.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Normalize the query as well as each creature name.
3. The reference uses `field.value.trim().toLowerCase()`. Explain the operation before copying it.

## Extend
Show an explicit no-results message and highlight matches using safe text nodes.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
