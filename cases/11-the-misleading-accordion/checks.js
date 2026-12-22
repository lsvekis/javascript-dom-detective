click('#drawer');check('Open state is announced',document.querySelector('#drawer').getAttribute('aria-expanded')==='true');check('Open panel is visible',!document.querySelector('#clue').hidden);
click('#drawer');check('Closed state is synchronized',document.querySelector('#drawer').getAttribute('aria-expanded')==='false'&&document.querySelector('#clue').hidden);
