let current = 'Blank notebook';
const past = [];
const render = () => document.querySelector('#savedDraft').textContent = current;
document.querySelector('#saveDraft').addEventListener('click', () => {
  past.push(document.querySelector('#draft').value);
  current = document.querySelector('#draft').value;
  render();
});
document.querySelector('#undo').addEventListener('click', () => {
  if (!past.length) return;
  current = past.pop();
  render();
});
