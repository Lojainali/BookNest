// MODULE 2: Signup page
initPage();
pageReady();

$('signup-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const { ok, data } = await api('POST', '/auth/signup', {
    name: valueOf('signup-name'),
    email: valueOf('signup-email'),
    password: valueOf('signup-password'),
    age: valueOf('signup-age'),
  });
  if (!ok) return showMessage(data.error, 'error');

  flash('Account created successfully. Please log in.');
  location.href = 'login.html';
});
