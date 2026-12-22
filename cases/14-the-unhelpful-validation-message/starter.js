document.querySelector('#signup').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
  email.setAttribute('aria-invalid', String(!valid));
  document.querySelector('#emailError').textContent = valid ? '' : 'Enter a sample email such as jo@example.com';
  document.querySelector('#signupStatus').textContent = valid ? 'Demo details checked; nothing sent.' : 'Fix the email field.';
  if (!valid) document.querySelector('#person').focus();
});
