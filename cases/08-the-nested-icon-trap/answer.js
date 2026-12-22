document.querySelector('#tasks').addEventListener('click', event => {
  const button = event.target.closest('button[data-task]');
  if (!button) return;
  button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  document.querySelector('#taskStatus').textContent = `Task ${button.dataset.task} updated`;
});
