document.querySelector('#sort').addEventListener('click', () => {
  const shelf = document.querySelector('#shelf');
  const cards = [...shelf.children];
  cards.sort((a,b) => Number(a.dataset.price) - Number(b.dataset.price));
  shelf.append(...cards);
});
