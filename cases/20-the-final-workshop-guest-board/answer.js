const guests = new Map();
const list = document.querySelector('#guests');
document.querySelector('#rsvp').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#guest').value.trim();
  const id = name.toLowerCase();
  const error = document.querySelector('#rsvpError'); error.textContent = '';
  if (!name) { error.textContent = 'Enter a sample name.'; return; }
  if (guests.has(id)) { error.textContent = 'That guest is already on the board.'; return; }
  if (guests.size >= 3) { error.textContent = 'The demo workshop is full.'; return; }
  guests.set(id, name);
  const row = document.createElement('li'); row.textContent = name; list.append(row);
  document.querySelector('#seats').textContent = `${3 - guests.size} seats available`;
});
