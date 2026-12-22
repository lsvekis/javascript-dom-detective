# JavaScript DOM Detective — learner source

20 short, real JavaScript interfaces to investigate, repair and extend. Companion interactive guide: https://discoveryvip.com/javascript-dom-detective/ .

## First five minutes
1. Install Node.js 20+ and extract this repository.
2. Open a terminal in this folder and run `npm start`. No dependency installation or API key is needed.
3. Open http://127.0.0.1:8811/ and choose case 01.
4. Try Launch a learning mission. The wrong element changes.
5. Open cases/01-the-silent-launch-button/starter.js in your code editor. Change button.textContent to message.textContent. Save and reload.
6. Click the preview button. Expect the announcement to say Mission launched! and the button label to remain clear.
7. Open http://127.0.0.1:8811/tests/ . Choose My starters, select case 01 and Run checks. All three should pass.
8. Read the case README, explain the fix and build its independent challenge.

## What is included
- cases/: twenty starters, answers, editable markup, interaction checks, runnable pages and detailed instructions.
- practice.css: readable styling for learning interfaces.
- tests/: a small isolated DOM test runner and selectable real-browser checks. It loads actual edited source files, not hidden copies.
- server.mjs: a read-only local HTTP server; it never changes external records.
- data/missions.json: the learner case index.

No production DiscoveryVIP course editor, catalog, sitemap, progress database, hosting configuration or owner upload instructions are included. The small test runner is included because it is necessary to learn and verify the DOM code.

## Checks
`npm test` checks JavaScript syntax only. For actual behavior start the server and use /tests/ in a browser. Reference answers should pass; unfinished mysteries should fail. Add new assertions to each case’s checks.js for your own feature. The check helper records a named boolean; click, type, submit, text, visible, key and tick exercise the actual DOM.

## Learning loop
Predict → try the flawed interface → read the concept → change code → run checks → explain → build a new feature. Three hints and troubleshooting are in every case README. Look at answer.js after your own attempt, then rebuild the interaction from a blank file.

Selectors must match markup.html. The multi-file pages need HTTP. Keep text insertion safe with textContent, test keyboard interaction manually, and document limits. Automated authored checks are not a complete accessibility or security audit. The sandbox is an educational boundary, not a general hostile-code execution service.

All inputs are fictional. Nothing sends messages, books real seats or calls an AI provider. Never include secrets or private data. The demo name-based guest identity is not a real authentication system.

Suggested repository name: javascript-dom-detective. Repository publication is not performed by these files.
