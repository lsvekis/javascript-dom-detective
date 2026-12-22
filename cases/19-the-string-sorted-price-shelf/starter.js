document.querySelector('#sort').addEventListener('click', () => {
  const shelf = document.querySelector('#shelf');
  const cards = [...shelf.children];
  cards.sort((a,b) => a.dataset.price.localeCompare(b.dataset.price));
  shelf.append(...cards);
});
