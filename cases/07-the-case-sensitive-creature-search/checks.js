type('#search','CAT');
check('Uppercase query finds Cat', visible('#creatures li').map(node=>node.textContent).join(',') === 'Cat');
check('Count reflects visible cards', text('#matches') === '1 matches');
type('#search','missing'); check('No match has a clear count', text('#matches') === '0 matches');
type('#search',''); check('Empty query shows all cards', visible('#creatures li').length === 3);
