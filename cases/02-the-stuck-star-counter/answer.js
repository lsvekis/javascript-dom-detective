let stars = 0;
const count = document.querySelector('#count');
document.querySelector('#star').addEventListener('click', () => {
  stars += 1;
  count.textContent = String(stars);
});
