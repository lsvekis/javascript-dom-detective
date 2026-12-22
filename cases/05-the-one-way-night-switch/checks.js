click('#theme');
check('First click enables night mode', document.querySelector('#room').classList.contains('night'));
check('Pressed state matches the style', document.querySelector('#theme').getAttribute('aria-pressed') === 'true');
click('#theme');
check('Second click restores daylight', !document.querySelector('#room').classList.contains('night'));
check('Pressed state returns to false', document.querySelector('#theme').getAttribute('aria-pressed') === 'false');
