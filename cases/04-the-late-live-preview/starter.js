const field = document.querySelector('#headline');
field.addEventListener('change', () => {
  document.querySelector('#poster').textContent = field.value.toUpperCase();
});
