click('#launch');
check('Click changes the announcement', text('#message') === 'Mission launched!');
check('The action label stays clear', text('#launch') === 'Launch a learning mission');
