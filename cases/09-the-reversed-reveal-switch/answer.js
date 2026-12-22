const checkbox = document.querySelector('#reveal');
checkbox.addEventListener('change', () => {
  document.querySelector('#demoCode').type = checkbox.checked ? 'text' : 'password';
});
