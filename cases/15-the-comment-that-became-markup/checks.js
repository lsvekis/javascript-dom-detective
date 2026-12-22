type('#comment','<strong>hello</strong> & welcome');click('#post');check('Typed markup remains literal text',text('#commentPreview')==='<strong>hello</strong> & welcome');check('No strong element is created',!document.querySelector('#commentPreview strong'));
type('#comment','A second note');click('#post');check('New text replaces the old preview',text('#commentPreview')==='A second note');
