const trigger = document.querySelector('#drawer');
const panel = document.querySelector('#clue');
trigger.addEventListener('click', () => {
  const open = trigger.getAttribute('aria-expanded') !== 'true';
  trigger.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
});
