type('#headline','code is fun');
check('Typing updates the live poster', text('#poster') === 'CODE IS FUN');
type('#headline','');
check('Clearing the field clears the poster', text('#poster') === '');
