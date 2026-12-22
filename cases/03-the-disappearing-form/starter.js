const form = document.querySelector('#badge');
form.addEventListener('submit', event => {
  // The default navigation was never stopped.
  const name = document.querySelector('#name').value.trim();
  document.querySelector('#badgeResult').textContent = `Welcome, ${name || 'explorer'}!`;
});
