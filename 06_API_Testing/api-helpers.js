// =====================================================================
// api-helpers.js - shared code for every student's Jest API tests.
// Requests are sent with fetch() (built into Node.js 18+).
// =====================================================================
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// Seeded test accounts (same as README.txt)
const USERS = {
  sara: { email: 'sara@booknest.test', password: 'Sara1234' },
  omar: { email: 'omar@booknest.test', password: 'Omar2026Omar2026Omar' },
  admin: { email: 'admin@booknest.test', password: 'Admin1234' },
  notify: { email: 'notify@booknest.test', password: 'Notify123' },
  wish19: { email: 'wish19@booknest.test', password: 'Wish1234' },
  wish20: { email: 'wish20@booknest.test', password: 'Wish1234' },
  buyer499: { email: 'buyer499@booknest.test', password: 'Buyer1234' },
};

// Seeded ids (see 00_BookNest_App/src/seed.js)
const id = (letter, n) => letter + String(n).padStart(23, '0');
const book = (n) => id('b', n);
const order = (n) => id('c', n);
const review = (n) => id('d', n);
const notification = (n) => id('e', n);

// Values that depend on today's date (Postman uses the same {{variables}})
const VARS = {
  thisYear: String(new Date().getFullYear()),
  nextYear: String(new Date().getFullYear() + 1),
};
const fillVars = (text) => text.replace(/\{\{(\w+)\}\}/g, (all, name) => VARS[name] ?? all);

async function resetData() {
  const res = await fetch(`${BASE_URL}/api/test/reset`, { method: 'POST' });
  if (!res.ok) throw new Error('Could not reset test data. Is BookNest running with ENABLE_TEST_ROUTES=true?');
}

// Precondition "logged in as ...": returns the token
async function login(userKey) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(USERS[userKey]),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Precondition failed: could not log in as ${userKey}`);
  return data.token;
}

// Sends one request. body = object (sent as JSON) | raw = text sent as it is
async function send({ method, path, body, raw, token }) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (raw !== undefined) payload = raw;
  else if (body !== undefined) payload = fillVars(JSON.stringify(body));
  const res = await fetch(`${BASE_URL}${path}`, { method, headers, body: payload });
  const text = await res.text();
  let json = {};
  try { json = JSON.parse(text); } catch (error) { json = { text }; }
  return { status: res.status, body: json };
}

// Reads "a.b.c" from an object
const valueAt = (object, dotPath) => dotPath.split('.').reduce((value, key) => (value == null ? undefined : value[key]), object);

// Data-driven runner: one Jest test per case.
// Case: { id, technique, negative, title, method, path, user | token, body | raw, expected: { status, json, has, match } }
function runApiCases(title, cases) {
  describe(title, () => {
    beforeEach(resetData); // every case starts from the same seeded data

    for (const c of cases) {
      test(`${c.id}: ${c.title} [${c.technique}${c.negative ? ', negative' : ''}]`, async () => {
        const token = c.user ? await login(c.user) : c.token;
        const res = await send({ ...c, token });

        expect(res.status).toBe(c.expected.status);
        for (const [dotPath, value] of Object.entries(c.expected.json || {})) {
          expect(valueAt(res.body, dotPath)).toEqual(value);
        }
        for (const dotPath of c.expected.has || []) {
          expect(valueAt(res.body, dotPath)).toBeDefined();
        }
        for (const [dotPath, pattern] of Object.entries(c.expected.match || {})) {
          expect(String(valueAt(res.body, dotPath))).toMatch(new RegExp(pattern));
        }
      });
    }
  });
}

module.exports = {
  BASE_URL, USERS, VARS, book, order, review, notification, resetData, login, send, runApiCases,
};
