const list = document.querySelector('#packing');
const renderCount = () => document.querySelector('#packingStatus').textContent = `${list.children.length} items`;
document.querySelector('#pack').addEventListener('submit', event => {
  event.preventDefault();
  const field = document.querySelector('#item');
  if (!field.value.trim()) return;
  const row = document.createElement('li');
  const label = document.createElement('span'); label.textContent = field.value.trim();
  const remove = document.createElement('button'); remove.type = 'button'; remove.dataset.remove = 'true';
  const icon = document.createElement('span'); icon.textContent = 'Remove'; remove.append(icon);
  row.append(label, remove); list.append(row); field.value = ''; renderCount();
});
list.addEventListener('click', event => {
  const remove = event.target.matches('button[data-remove]') ? event.target : null;
  if (remove) { remove.closest('li').remove(); renderCount(); }
});
