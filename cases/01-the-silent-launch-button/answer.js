const button = document.querySelector('#launch');
const message = document.querySelector('#message');
button.addEventListener('click', () => {
  message.textContent = 'Mission launched!';
});
