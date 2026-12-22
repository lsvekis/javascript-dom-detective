const field = document.querySelector('#headline');
field.addEventListener('input', () => {
  document.querySelector('#poster').textContent = field.value.toUpperCase();
});
