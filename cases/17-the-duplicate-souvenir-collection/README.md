# Case 17: The duplicate souvenir collection

## Learn
Set, identity and rendered state

## The mystery
Collecting the same souvenir twice should not increase the unique collection count.

## Predict
Does a Set prevent duplicates if each click changes the ID?

## Understand
Set keeps unique primitive values. Repeating add with the same string does not change size. Stable identity is part of the application rule; adding an event counter to the ID makes duplicates look unique. Render the collection from that one source of state.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/17-the-duplicate-souvenir-collection/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Store the stable souvenir ID rather than inventing a different ID for every click.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Store the stable souvenir ID rather than inventing a different ID for every click.
3. The reference uses `collected.add(button.dataset.souvenir);`. Explain the operation before copying it.

## Extend
Add a Remove action and a derived percentage for the three known souvenirs.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
