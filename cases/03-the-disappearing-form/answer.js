const form = document.querySelector('#badge');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  document.querySelector('#badgeResult').textContent = `Welcome, ${name || 'explorer'}!`;
});
