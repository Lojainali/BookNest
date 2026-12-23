// MODULE 1: Login page
initPage();
pageReady();

$('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const { ok, data } = await api('POST', '/auth/login', {
    email: valueOf('login-email'),
    password: valueOf('login-password'),
  });
  if (!ok) return showMessage(data.error, 'error');

  saveLogin(data.token, data.user);
  flash(`Login successful. Welcome, ${data.user.name}!`);
  // go back to the page that asked for login (only our own pages are allowed)
  const next = queryParam('next') || '';
  location.href = /^[a-z]+\.html(\?[\w=&%-]*)?$/.test(next) ? next : 'index.html';
});
