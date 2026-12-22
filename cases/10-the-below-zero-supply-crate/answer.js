let quantity = 0;
const render = () => document.querySelector('#quantity').textContent = String(quantity);
document.querySelector('#plus').addEventListener('click', () => { quantity += 1; render(); });
document.querySelector('#minus').addEventListener('click', () => {
  quantity = Math.max(0, quantity - 1);
  render();
});
