type('#name','  Jo  ');
const event = new Event('submit',{bubbles:true,cancelable:true});
document.querySelector('#badge').dispatchEvent(event);
check('App prevents default form navigation', event.defaultPrevented);
check('Submitted text is read and trimmed', text('#badgeResult') === 'Welcome, Jo!');
type('#name','   '); submit('#badge');
check('Empty input gets a useful fallback', text('#badgeResult') === 'Welcome, explorer!');
