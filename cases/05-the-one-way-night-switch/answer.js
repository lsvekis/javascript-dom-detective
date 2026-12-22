const room = document.querySelector('#room');
const button = document.querySelector('#theme');
button.addEventListener('click', () => {
  const night = room.classList.toggle('night');
  button.setAttribute('aria-pressed', String(night));
});
