// MODULE 4: User profile page
initPage();

function fillForm(user) {
  $('profile-email').textContent = user.email;
  $('profile-age').textContent = user.age ?? '-';
  $('profile-name').value = user.name;
  $('profile-phone').value = user.phone || '';
  $('profile-bio').value = user.bio || '';
  updateCounter();
  saveLogin(localStorage.getItem('token'), user); // keep the navbar name up to date
}

function updateCounter() {
  $('bio-counter').textContent = `${$('profile-bio').value.length}/150`;
}

async function loadProfile() {
  const { ok, data } = await api('GET', '/profile');
  if (ok) fillForm(data.user);
}

$('profile-bio').addEventListener('input', updateCounter);

$('profile-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const { ok, data } = await api('PUT', '/profile', {
    name: valueOf('profile-name'),
    phone: valueOf('profile-phone'),
    bio: valueOf('profile-bio'),
  });
  if (!ok) return showMessage(data.error, 'error');
  fillForm(data.user);
  renderNavbar();
  showMessage(data.message);
});

$('profile-remove-bio').addEventListener('click', async () => {
  hideMessage();
  const { ok, data } = await api('DELETE', '/profile/bio');
  if (!ok) return showMessage(data.error, 'error');
  fillForm(data.user);
  showMessage(data.message);
});

if (requireLogin()) loadProfile().then(pageReady);
