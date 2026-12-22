# Case 20: The final workshop guest board

## Learn
composition, duplicate guards and safe rendering

## The mystery
Combine forms, normalized identity and safe DOM updates in a useful local guest board. Prevent a repeated name from claiming two seats.

## Predict
Should MAYA and Maya claim separate seats in this demo’s name-based rule?

## Understand
A Map associates an identity key with a display name. Normalization makes Maya and MAYA the same identity in this limited local demo. This is not a real identity system: different people may share names. Validate before creating a row, render text safely and derive remaining capacity from one collection. Nothing is sent or booked externally.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/20-the-final-workshop-guest-board/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Normalize the lookup ID while preserving the guest’s display spelling.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Normalize the lookup ID while preserving the guest’s display spelling.
3. The reference uses `const id = name.toLowerCase();`. Explain the operation before copying it.

## Extend
Add stable generated IDs, remove controls, versioned local persistence and a review-before-import backup. Write new tests before each feature.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
