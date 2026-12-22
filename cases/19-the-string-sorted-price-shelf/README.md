# Case 19: The string-sorted price shelf

## Learn
dataset strings and numeric comparisons

## The mystery
The gift shelf sorts 100 before 20. Compare numeric prices while preserving the actual cards.

## Predict
Are data-price attributes numbers or strings when read through dataset?

## Understand
dataset values are strings. A locale text comparison is not a price comparison. A comparator that subtracts numbers orders by magnitude. append with existing elements moves them instead of cloning them, preserving their identity and attached state.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/19-the-string-sorted-price-shelf/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Convert data attributes to numbers for a numeric sort.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Convert data attributes to numbers for a numeric sort.
3. The reference uses `Number(a.dataset.price) - Number(b.dataset.price)`. Explain the operation before copying it.

## Extend
Add a high-to-low option and a deterministic name tie-breaker for equal prices.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
