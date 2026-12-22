click('#open');check('Native modal opens',document.querySelector('#confirm').open);
click('#cancel');await tick();check('Cancel is reported',text('#decision')==='Cancelled.');check('Focus returns to the launcher',document.activeElement===document.querySelector('#open'));
click('#open');click('#accept');await tick();check('Confirm has a distinct outcome',text('#decision')==='Demo confirmed.'&&!document.querySelector('#confirm').open);
