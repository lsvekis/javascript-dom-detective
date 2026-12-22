# Case 15: The comment that became markup

## Learn
safe DOM insertion and text boundaries

## The mystery
A comment preview treats typed markup as page structure. Keep a visitor’s words as text.

## Predict
Should a plain comment create a new strong element or display the characters?

## Understand
innerHTML parses HTML; textContent inserts plain text. A string can be harmless as text but unsafe in another context. This wall needs no rich formatting, so parsing markup adds unnecessary behavior. A markup-looking test demonstrates the difference without running a harmful payload.

## Step by step
1. Start the repository server with npm start and open http://127.0.0.1:8811/cases/15-the-comment-that-became-markup/ .
2. Try the control and notice the flawed behavior.
3. Open starter.js in your code editor. Use textContent when the feature needs plain user text.
4. Save, reload and try the action again. Change an input or repeat an action.
5. Open http://127.0.0.1:8811/tests/ . Choose My starters and run this case’s real interaction checks.
6. Explain why it works. Inspect answer.js only after trying the repair.
7. Add a new check in checks.js, observe it fail, then implement your independent feature.

## Three clues
1. Identify the element or state that should change.
2. Use textContent when the feature needs plain user text.
3. The reference uses `textContent = text`. Explain the operation before copying it.

## Extend
Render a list of comments with createElement and textContent, and add a clear empty state.

## Files
- starter.js: your editable JavaScript.
- answer.js: complete reference.
- markup.html: editable interface structure used by both practice pages and checks.
- checks.js: authored DOM interactions with exact expected behavior.
- index.html / answer.html: runnable pages loading the actual source files.

## Explain and debug
Describe the event, the state and the changed element. Compare selectors with markup.html. Read the first error, change one thing and repeat the same action. Authored checks cover a specific contract, not every input or accessibility requirement. Test keyboard interaction manually as well.

All records are fictional. Nothing is submitted externally. Use HTTP for the multi-file pages. Do not put secrets or private data in practice inputs.
