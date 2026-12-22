click('[data-task="a"] span');
check('Nested icon activates its parent task', document.querySelector('[data-task="a"]').getAttribute('aria-pressed') === 'true');
check('Delegation selects the correct ID', text('#taskStatus') === 'Task a updated');
click('[data-task="b"]');
check('Another task uses the same listener', document.querySelector('[data-task="b"]').getAttribute('aria-pressed') === 'true');
