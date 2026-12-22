const note = document.querySelector('#note');
note.addEventListener('input', () => {
  const left = 20 - note.value.length;
  document.querySelector('#remaining').textContent = `${left} characters left`;
});
