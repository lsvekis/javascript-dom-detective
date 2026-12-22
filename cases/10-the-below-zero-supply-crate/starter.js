let quantity = 0;
const render = () => document.querySelector('#quantity').textContent = String(quantity);
document.querySelector('#plus').addEventListener('click', () => { quantity += 1; render(); });
document.querySelector('#minus').addEventListener('click', () => {
  quantity = quantity - 1;
  render();
});
