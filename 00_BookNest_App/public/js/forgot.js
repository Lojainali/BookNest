// MODULE 3: Password reset page
initPage();
pageReady();

// Step 1: ask for a code
$('forgot-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  $('demo-code').hidden = true;
  const { ok, data } = await api('POST', '/auth/forgot', { email: valueOf('forgot-email') });
  if (!ok) return showMessage(data.error, 'error');

  showMessage(data.message);
  $('reset-email').value = valueOf('forgot-email');
  if (data.demoCode) {
    // no e-mail server in this project: test mode shows the code on the page
    $('demo-code').textContent = `Demo mode: your reset code is ${data.demoCode}`;
    $('demo-code').dataset.code = data.demoCode;
    $('demo-code').hidden = false;
  }
});

// Step 2: set the new password
$('reset-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const { ok, data } = await api('POST', '/auth/reset', {
    email: valueOf('reset-email'),
    code: valueOf('reset-code'),
    newPassword: valueOf('reset-password'),
    confirmPassword: valueOf('reset-confirm'),
  });
  if (!ok) return showMessage(data.error, 'error');

  flash('Password has been reset. Please log in with your new password.');
  location.href = 'login.html';
});
