// S1 - Module: Login - Selenium test design (EP + BVA)
// Rules: valid email | password 8-20 characters | account locked on the 5th wrong password
module.exports = {
  student: 'S1',
  module: 'Login',
  page: 'login.html',
  cases: [
    {
      id: 'S1-SEL-01', technique: 'BVA', title: 'Login with a valid 8-character password (lower boundary)',
      action: 'login', data: { email: 'sara@booknest.test', password: 'Sara1234' },
      expected: { page: 'index.html', status: 'success', text: 'Login successful', texts: { 'nav-user': 'Hi, Sara Ahmed' } },
    },
    {
      id: 'S1-SEL-02', technique: 'BVA', title: 'Login with a valid 20-character password (upper boundary)',
      action: 'login', data: { email: 'omar@booknest.test', password: 'Omar2026Omar2026Omar' },
      expected: { page: 'index.html', status: 'success', text: 'Login successful', texts: { 'nav-user': 'Hi, Omar Hassan' } },
    },
    {
      id: 'S1-SEL-03', technique: 'BVA', title: 'Password of 7 characters is rejected (just below minimum)',
      action: 'login', data: { email: 'sara@booknest.test', password: 'Sara123' },
      expected: { status: 'error', text: 'Password must be 8-20 characters' },
    },
    {
      id: 'S1-SEL-04', technique: 'BVA', title: 'Password of 21 characters is rejected (just above maximum)',
      action: 'login', data: { email: 'omar@booknest.test', password: 'Omar2026Omar2026Omar1' },
      expected: { status: 'error', text: 'Password must be 8-20 characters' },
    },
    {
      id: 'S1-SEL-05', technique: 'EP', title: 'Email without "@" is rejected (invalid email partition)',
      action: 'login', data: { email: 'sara.booknest.test', password: 'Sara1234' },
      expected: { status: 'error', text: 'Please enter a valid email' },
    },
    {
      id: 'S1-SEL-06', technique: 'EP', title: 'Empty email and empty password are rejected',
      action: 'login', data: { email: '', password: '' },
      expected: { status: 'error', text: 'Please enter a valid email' },
    },
    {
      id: 'S1-SEL-07', technique: 'EP', title: 'Unregistered email is rejected',
      action: 'login', data: { email: 'nobody@booknest.test', password: 'Nobody123' },
      expected: { status: 'error', text: 'Invalid email or password' },
    },
    {
      id: 'S1-SEL-08', technique: 'BVA', title: '4th wrong password (one below the lock limit) shows 1 attempt left',
      pre: 'Account three@booknest.test already has 3 failed logins',
      action: 'login', data: { email: 'three@booknest.test', password: 'Wrong1234' },
      expected: { status: 'error', text: 'Invalid email or password. 1 attempt left' },
    },
    {
      id: 'S1-SEL-09', technique: 'BVA', title: '5th wrong password (at the lock limit) locks the account',
      pre: 'Account four@booknest.test already has 4 failed logins',
      action: 'login', data: { email: 'four@booknest.test', password: 'Wrong1234' },
      expected: { status: 'error', text: 'Account locked after 5 failed attempts' },
    },
    {
      id: 'S1-SEL-10', technique: 'BVA', title: 'Correct password after 4 failed logins still logs in',
      pre: 'Account four@booknest.test already has 4 failed logins',
      action: 'login', data: { email: 'four@booknest.test', password: 'Four1234' },
      expected: { page: 'index.html', status: 'success', text: 'Login successful' },
    },
  ],
};
