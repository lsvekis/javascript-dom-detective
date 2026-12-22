click('#minus');check('Empty crate stays at zero',text('#quantity')==='0');
click('#plus');click('#plus');click('#minus');check('Normal updates remain correct',text('#quantity')==='1');
click('#minus');click('#minus');check('Repeated removal never goes negative',text('#quantity')==='0');
