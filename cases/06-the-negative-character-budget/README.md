# Case 06: The negative character budget

## Learn
length, Math.max and boundary tests

## The mystery
The postcard desk should report remaining space without showing a negative allowance.

## Predict
What should the display say after 25 characters in a 20-character budget?

## Understand
length counts UTF-16 code units, which differ from user-perceived characters for some emoji and combined letters. This beginner exercise deliberately uses a code-unit budget. Math.max chooses zero when the subtraction is negative; it does not prevent typing.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/06-the-negative-character-budget/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Clamp the displayed allowance at zero.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Clamp the displayed allowance at zero.
3. The reference uses `Math.max(0, 20 - note.value.length)`. Explain the operation before copying it.

## Extend
Add a separate over-budget warning. For multilingual text, compare length with Intl.Segmenter.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
