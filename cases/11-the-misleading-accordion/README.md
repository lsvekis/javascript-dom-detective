# Case 11: The misleading accordion

## Learn
hidden, aria-expanded and one state

## The mystery
The clue drawer looks open while assistive technology is told it is closed. Synchronize both views of state.

## Predict
If open is true, should panel.hidden be true or false?

## Understand
Choose one boolean open, then derive both the ARIA attribute and visibility from it. Attributes are strings, which is why the comparison checks "true". Native buttons already support Enter and Space; the click listener receives those activations too.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/11-the-misleading-accordion/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. A panel should be hidden exactly when its expanded state is false.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. A panel should be hidden exactly when its expanded state is false.
3. The reference uses `panel.hidden = !open`. Explain the operation before copying it.

## Extend
Add a second drawer with independent state and unique aria-controls IDs.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
