# Case 12: The keyboard tab detour

## Learn
keyboard events, wrapping and focus

## The mystery
The map tabs support a mouse, but ArrowLeft from the first tab gets lost.

## Predict
What does -1 % 3 return, and why must a wrapped index stay nonnegative?

## Understand
Remainder can be negative in JavaScript. Normalize the index before wrapping. A single selected tab has tabindex=0; others are reachable with arrow keys. The selected panel and aria-selected update together, and focus moves to the activated tab. This example deliberately uses automatic activation.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/12-the-keyboard-tab-detour/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Add the tab count before using remainder so leftward movement never creates a negative index.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Add the tab count before using remainder so leftward movement never creates a negative index.
3. The reference uses `+ tabs.length) % tabs.length`. Explain the operation before copying it.

## Extend
Replace the fixed final index with tabs.length - 1 and test a fourth tab.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
