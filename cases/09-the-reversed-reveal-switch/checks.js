const box=document.querySelector('#reveal');box.checked=true;box.dispatchEvent(new Event('change',{bubbles:true}));
check('Checked means visible', document.querySelector('#demoCode').type === 'text');
box.checked=false;box.dispatchEvent(new Event('change',{bubbles:true}));
check('Unchecked restores masking', document.querySelector('#demoCode').type === 'password');
check('The fictional value is preserved', document.querySelector('#demoCode').value === 'DEMO-ONLY-42');
