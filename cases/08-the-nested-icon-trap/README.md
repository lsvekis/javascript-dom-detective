# Case 08: The nested icon trap

## Learn
event bubbling and closest

## The mystery
Clicking a task’s word works, but its star icon does nothing. Repair the delegated listener.

## Predict
Is event.target always the button when a button contains an icon?

## Understand
A click bubbles from the deepest target through its ancestors. event.target can be the icon inside a button. closest walks upward to the button, and dataset reads data-* values. One parent listener can handle existing and future task buttons.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/08-the-nested-icon-trap/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Find the nearest matching button even when the clicked target is a nested span.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Find the nearest matching button even when the clicked target is a nested span.
3. The reference uses `event.target.closest('button[data-task]')`. Explain the operation before copying it.

## Extend
Add tasks dynamically and prove the original delegated listener handles them.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
