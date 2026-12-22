# Case 13: The vanishing dialog focus

## Learn
showModal, close and focus restoration

## The mystery
The confirmation closes, but keyboard focus is left without a useful destination. Return it to the launcher.

## Predict
After a dialog closes, which control should a keyboard user continue from?

## Understand
showModal invokes native modal behavior instead of only adding an open attribute. close records a returnValue and triggers a close event. Native dialogs already support Escape. Focus should return to a logical control; moving it to a status paragraph is surprising. This lab performs no consequential action.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/13-the-vanishing-dialog-focus/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Restore focus to the button that opened the dialog.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Restore focus to the button that opened the dialog.
3. The reference uses `launcher.focus();`. Explain the operation before copying it.

## Extend
Add a description with aria-describedby and manually test Tab, Shift+Tab and Escape.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
