// S1 - Module: Login - API test design (POST /api/auth/login, GET /api/auth/me, POST /api/auth/logout)
module.exports = {
  student: 'S1',
  module: 'Login',
  cases: [
    {
      id: 'S1-API-01', technique: 'EP', title: 'Valid login returns 200 and a session token',
      method: 'POST', path: '/api/auth/login', body: { email: 'buyer499@booknest.test', password: 'Buyer1234' },
      expected: { status: 200, json: { message: 'Login successful', 'user.email': 'buyer499@booknest.test' }, has: ['token'] },
    },
    {
      id: 'S1-API-02', technique: 'EP', title: 'GET /me with a valid token returns the logged-in user',
      method: 'GET', path: '/api/auth/me', user: 'sara',
      expected: { status: 200, json: { 'user.name': 'Sara Ahmed', 'user.role': 'user' } },
    },
    {
      id: 'S1-API-03', technique: 'EP', negative: true, title: 'GET /me without a token returns 401',
      method: 'GET', path: '/api/auth/me',
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S1-API-04', technique: 'EP', negative: true, title: 'GET /me with an expired session token returns 401',
      method: 'GET', path: '/api/auth/me', token: 'expired-session-token',
      expected: { status: 401, json: { error: 'Session expired. Please log in again.' } },
    },
    {
      id: 'S1-API-05', technique: 'EP', title: 'Logout with a valid token returns 200',
      method: 'POST', path: '/api/auth/logout', user: 'sara',
      expected: { status: 200, json: { message: 'Logged out successfully' } },
    },
    {
      id: 'S1-API-06', technique: 'BVA', negative: true, title: 'Password of 21 characters returns 400',
      method: 'POST', path: '/api/auth/login', body: { email: 'sara@booknest.test', password: 'A1234567890123456789b' },
      expected: { status: 400, json: { error: 'Password must be 8-20 characters' } },
    },
    {
      id: 'S1-API-07', technique: 'EP', negative: true, title: 'NoSQL injection object as email returns 400',
      method: 'POST', path: '/api/auth/login', body: { email: { $ne: null }, password: 'Wrong1234' },
      expected: { status: 400, json: { error: 'Please enter a valid email' } },
    },
    {
      id: 'S1-API-08', technique: 'EP', negative: true, title: 'Locked account returns 423 even with the right password',
      method: 'POST', path: '/api/auth/login', body: { email: 'locked@booknest.test', password: 'Locked123' },
      expected: { status: 423, json: { error: 'Account locked after 5 failed attempts. Please reset your password.' } },
    },
    {
      id: 'S1-API-09', technique: 'BVA', negative: true, title: 'First wrong password returns 401 with 4 attempts left',
      method: 'POST', path: '/api/auth/login', body: { email: 'omar@booknest.test', password: 'Wrong12345' },
      expected: { status: 401, json: { error: 'Invalid email or password. 4 attempts left', attemptsLeft: 4 } },
    },
    {
      id: 'S1-API-10', technique: 'EP', negative: true, title: 'Broken JSON body returns 400',
      method: 'POST', path: '/api/auth/login', raw: '{"email": "sara@booknest.test", "password": ',
      expected: { status: 400, json: { error: 'Invalid JSON body' } },
    },
  ],
};
