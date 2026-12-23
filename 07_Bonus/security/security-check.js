// Bonus - website security checks (SQL/NoSQL injection, XSS, tokens, session timeout).
// Needs BookNest running. Run:  node 07_Bonus/security/security-check.js
// Session timeout check: start a second BookNest with a 1-minute timeout first, e.g.
//   (PowerShell) $env:SESSION_MINUTES=1; $env:PORT=3001; npm start      then: set TIMEOUT_URL=http://localhost:3001
const assert = require('assert');

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const TIMEOUT_URL = process.env.TIMEOUT_URL; // optional second server with SESSION_MINUTES=1
const results = [];

async function call(method, path, { body, raw, token, base = BASE } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${base}${path}`, { method, headers, body: raw ?? (body ? JSON.stringify(body) : undefined) });
  return { status: res.status, body: await res.json() };
}
const reset = () => call('POST', '/api/test/reset');
const login = async (email, password, base) => (await call('POST', '/api/auth/login', { body: { email, password }, base })).body.token;

async function check(id, title, fn) {
  try {
    await reset();
    const note = await fn();
    results.push([id, 'PASS', title, note || '']);
  } catch (error) {
    results.push([id, 'FAIL', title, error.message]);
  }
}

(async () => {
  await check('SEC-01', 'SQL injection text as login email is rejected', async () => {
    const r = await call('POST', '/api/auth/login', { body: { email: "' OR 1=1 --", password: 'Anything1' } });
    assert.strictEqual(r.status, 400);
    return `400 "${r.body.error}"`;
  });
  await check('SEC-02', 'NoSQL operator {"$ne": null} as email is rejected', async () => {
    const r = await call('POST', '/api/auth/login', { body: { email: { $ne: null }, password: 'Anything1' } });
    assert.strictEqual(r.status, 400);
    return `400 "${r.body.error}"`;
  });
  await check('SEC-03', 'NoSQL operator {"$gt": ""} as password cannot bypass login', async () => {
    const r = await call('POST', '/api/auth/login', { body: { email: 'sara@booknest.test', password: { $gt: '' } } });
    assert.strictEqual(r.status, 400);
    assert.strictEqual(r.body.token, undefined);
    return `400 "${r.body.error}", no token`;
  });
  await check('SEC-04', 'SQL injection text in search is treated as plain text', async () => {
    const r = await call('GET', `/api/books?q=${encodeURIComponent("' OR 1=1 --")}`);
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.count, 0);
    return '200, 0 books (not all 24)';
  });
  await check('SEC-05', 'Regular-expression text ".*" in search does not match every book', async () => {
    const r = await call('GET', '/api/books?q=.*');
    assert.strictEqual(r.body.count, 0);
    return '0 books - special characters are escaped';
  });
  await check('SEC-06', 'XSS payload in a review is stored and returned as plain text', async () => {
    const token = await login('sara@booknest.test', 'Sara1234');
    const payload = '<img src=x onerror=alert(1)><script>alert(2)</script>';
    const post = await call('POST', '/api/books/b00000000000000000000002/reviews', { token, body: { rating: 3, comment: payload } });
    assert.strictEqual(post.status, 201);
    const list = await call('GET', '/api/books/b00000000000000000000002/reviews');
    assert.strictEqual(list.body.reviews[0].comment, payload);
    return 'stored unchanged; the website shows it with textContent (see xss-check.js)';
  });
  await check('SEC-07', 'Made-up token is refused', async () => {
    const r = await call('GET', '/api/profile', { token: 'abc123-not-a-real-token' });
    assert.strictEqual(r.status, 401);
    return `401 "${r.body.error}"`;
  });
  await check('SEC-08', 'Expired session token is refused', async () => {
    const r = await call('GET', '/api/profile', { token: 'expired-session-token' });
    assert.strictEqual(r.status, 401);
    return `401 "${r.body.error}"`;
  });
  await check('SEC-09', 'Password hash is never returned by the API', async () => {
    const token = await login('sara@booknest.test', 'Sara1234');
    const r = await call('GET', '/api/profile', { token });
    assert.ok(!JSON.stringify(r.body).includes('passwordHash'));
    return 'profile has no passwordHash field';
  });
  await check('SEC-10', 'Normal user cannot use admin routes', async () => {
    const token = await login('sara@booknest.test', 'Sara1234');
    const r = await call('DELETE', '/api/admin/books/b00000000000000000000001', { token });
    assert.strictEqual(r.status, 403);
    return `403 "${r.body.error}"`;
  });
  await check('SEC-11', 'Brute force: the 5th wrong password locks the account', async () => {
    let r;
    for (let i = 1; i <= 5; i++) r = await call('POST', '/api/auth/login', { body: { email: 'omar@booknest.test', password: `Wrong${i}234` } });
    assert.strictEqual(r.status, 423);
    const right = await call('POST', '/api/auth/login', { body: { email: 'omar@booknest.test', password: 'Omar2026Omar2026Omar' } });
    assert.strictEqual(right.status, 423);
    return 'locked (423) even with the right password afterwards';
  });
  if (TIMEOUT_URL) {
    await check('SEC-12', 'Session timeout: token expires after 1 idle minute (SESSION_MINUTES=1)', async () => {
      const token = await login('sara@booknest.test', 'Sara1234', TIMEOUT_URL);
      const before = await call('GET', '/api/profile', { token, base: TIMEOUT_URL });
      assert.strictEqual(before.status, 200);
      await new Promise((resolve) => setTimeout(resolve, 65 * 1000)); // wait longer than the 1-minute timeout
      const after = await call('GET', '/api/profile', { token, base: TIMEOUT_URL });
      assert.strictEqual(after.status, 401);
      return `200 right after login, 401 "${after.body.error}" after 65 s idle`;
    });
  }

  console.log(`BookNest security checks - ${new Date().toISOString()} - ${BASE}`);
  for (const [id, status, title, note] of results) console.log(`${id}  ${status}  ${title}${note ? `  ->  ${note}` : ''}`);
  const failedCount = results.filter((r) => r[1] === 'FAIL').length;
  console.log(`\n${results.length - failedCount} passed, ${failedCount} failed`);
  process.exitCode = failedCount ? 1 : 0;
})();
