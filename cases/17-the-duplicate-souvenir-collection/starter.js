const collected = new Set();
for (const button of document.querySelectorAll('[data-souvenir]')) {
  button.addEventListener('click', () => {
    collected.add(button.dataset.souvenir + "-" + collected.size);
    document.querySelector('#souvenirs').textContent = `${collected.size} unique souvenirs`;
    const list = document.querySelector('#collection'); list.replaceChildren();
    for (const id of collected) { const row = document.createElement('li'); row.textContent = id; list.append(row); }
  });
}
