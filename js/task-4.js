const form = document.querySelector('.login-form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const loginForm = event.currentTarget;
  const formData = new FormData(loginForm);
  const email = formData.get('email').trim();
  const password = formData.get('password').trim();

  if (!email || !password) {
    alert('All form fields must be filled in');
    return;
  }

  console.log({ email, password });
  loginForm.reset();
});
