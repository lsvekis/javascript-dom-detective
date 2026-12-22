click('#star'); click('#star'); click('#star');
check('Three clicks produce three stars', text('#count') === '3');
click('#star');
check('State continues across events', text('#count') === '4');
