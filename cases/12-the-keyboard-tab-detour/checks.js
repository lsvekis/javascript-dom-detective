key('#tab0','ArrowLeft');check('Left from first wraps to last',document.querySelector('#tab2').getAttribute('aria-selected')==='true');check('Focus moves with keyboard selection',document.activeElement===document.querySelector('#tab2'));
key('#tab2','Home');check('Home returns to first',document.querySelector('#tab0').tabIndex===0&&!document.querySelector('#panel0').hidden);
click('#tab1');check('Mouse selection uses the same activation rule',!document.querySelector('#panel1').hidden&&document.querySelector('#tab0').tabIndex===-1);
