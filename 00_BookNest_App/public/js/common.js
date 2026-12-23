// =====================================================================
// common.js - shared by every page: API calls, login state, navbar, messages
// User text is always shown with textContent (never innerHTML) -> no XSS.
// =====================================================================

// Calls the BookNest API and returns { ok, status, data }
async function api(method, path, body) {
  const headers = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`/api${path}`, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));

  // token expired or invalid -> forget it and go to the login page
  if (response.status === 401 && token) {
    clearLogin();
    flash(data.error || 'Please log in first', 'error');
    location.href = `login.html?next=${encodeURIComponent(currentPage())}`;
    return new Promise(() => {}); // stop the caller, the page is changing
  }
  return { ok: response.ok, status: response.status, data };
}

// ----- login state -----
function saveLogin(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}
function clearLogin() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
function currentUser() {
  return localStorage.getItem('token') ? JSON.parse(localStorage.getItem('user') || 'null') : null;
}
function currentPage() {
  return location.pathname.split('/').pop() + location.search;
}

// Pages that need a logged-in user call this first
function requireLogin() {
  if (currentUser()) return true;
  flash('Please log in first', 'error');
  location.href = `login.html?next=${encodeURIComponent(currentPage())}`;
  return false;
}

// ----- messages -----
// Every page has <div id="message">. data-status="success" or "error" (used by the tests).
function showMessage(text, type = 'success') {
  const box = document.getElementById('message');
  box.textContent = text;
  box.className = `message ${type}`;
  box.dataset.status = type;
  box.hidden = false;
}
function hideMessage() {
  const box = document.getElementById('message');
  box.hidden = true;
  box.textContent = '';
  box.dataset.status = '';
}
// A message that is shown on the NEXT page (after a redirect)
function flash(text, type = 'success') {
  sessionStorage.setItem('flash', JSON.stringify({ text, type }));
}
function showFlash() {
  const saved = sessionStorage.getItem('flash');
  if (!saved) return;
  sessionStorage.removeItem('flash');
  const { text, type } = JSON.parse(saved);
  showMessage(text, type);
}

// ----- small helpers -----
const $ = (id) => document.getElementById(id);
const valueOf = (id) => $(id).value;
const money = (n) => `${Number(n).toFixed(2)} EGP`;
const queryParam = (name) => new URLSearchParams(location.search).get(name);

// Creates an element: el('td', { className: 'x', textContent: 'hi' })
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'dataset') Object.assign(node.dataset, value);
    else node[key] = value;
  }
  for (const child of children) node.append(child);
  return node;
}

// ----- navbar -----
async function renderNavbar() {
  const nav = $('navbar');
  const user = currentUser();
  const link = (id, href, text) => el('a', { id, href, textContent: text });

  const left = el('div', { className: 'nav-left' }, [
    el('a', { id: 'nav-home', href: 'index.html', className: 'brand', textContent: 'BookNest' }),
    link('nav-search', 'index.html', 'Search'),
  ]);
  const right = el('div', { className: 'nav-right' });

  if (user) {
    const cartCount = el('span', { id: 'nav-cart-count', className: 'badge', textContent: '0' });
    const notifCount = el('span', { id: 'nav-notif-count', className: 'badge', textContent: '0' });
    left.append(
      link('nav-wishlist', 'wishlist.html', 'Wishlist'),
      el('a', { id: 'nav-cart', href: 'cart.html' }, ['Cart ', cartCount]),
      link('nav-orders', 'orders.html', 'Orders'),
      el('a', { id: 'nav-notifications', href: 'notifications.html' }, ['Notifications ', notifCount]),
      link('nav-profile', 'profile.html', 'Profile'),
    );
    if (user.role === 'admin') left.append(link('nav-admin', 'admin.html', 'Admin'));
    const logout = el('button', { id: 'nav-logout', type: 'button', className: 'link-button', textContent: 'Log out' });
    logout.addEventListener('click', logOut);
    right.append(el('span', { id: 'nav-user', textContent: `Hi, ${user.name}` }), logout);
    nav.replaceChildren(left, right);
    updateNavCounts();
  } else {
    right.append(link('nav-login', 'login.html', 'Log in'), link('nav-signup', 'signup.html', 'Sign up'));
    nav.replaceChildren(left, right);
  }
}

async function updateNavCounts() {
  if (!currentUser()) return;
  const [cart, notifications] = await Promise.all([api('GET', '/cart'), api('GET', '/notifications?limit=1')]);
  if (cart.ok && $('nav-cart-count')) $('nav-cart-count').textContent = cart.data.count;
  if (notifications.ok && $('nav-notif-count')) $('nav-notif-count').textContent = notifications.data.unread;
}

async function logOut() {
  await api('POST', '/auth/logout');
  clearLogin();
  flash('Logged out successfully');
  location.href = 'index.html';
}

// Every page starts with this
function initPage() {
  renderNavbar();
  showFlash();
}

// Tests wait for <body data-ready="true"> before typing, so the page's data is already loaded
function pageReady() {
  document.body.dataset.ready = 'true';
}
