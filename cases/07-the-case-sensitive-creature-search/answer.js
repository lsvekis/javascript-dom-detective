const field = document.querySelector('#search');
field.addEventListener('input', () => {
  const query = field.value.trim().toLowerCase();
  let matches = 0;
  for (const card of document.querySelectorAll('#creatures li')) {
    const show = card.textContent.toLowerCase().includes(query);
    card.hidden = !show;
    if (show) matches += 1;
  }
  document.querySelector('#matches').textContent = `${matches} matches`;
});
