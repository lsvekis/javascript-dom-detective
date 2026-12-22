document.querySelector('#post').addEventListener('click', () => {
  const text = document.querySelector('#comment').value;
  document.querySelector('#commentPreview').textContent = text;
});
