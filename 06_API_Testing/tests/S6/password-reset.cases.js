// S6 - Module: Password reset - API test design (POST /api/auth/forgot, POST /api/auth/reset)
// Seeded: reset@booknest.test has the valid code 246810, expired@booknest.test has the expired code 135790
module.exports = {
  student: 'S6',
  module: 'Password reset',
  cases: [
    {
      id: 'S6-API-01', technique: 'EP', title: 'Forgot password for a registered email returns 200 and a 6-digit code',
      method: 'POST', path: '/api/auth/forgot', body: { email: 'sara@booknest.test' },
      expected: { status: 200, json: { message: 'Reset code sent to your email' }, match: { demoCode: '^\\d{6}$' } },
    },
    {
      id: 'S6-API-02', technique: 'EP', negative: true, title: 'Forgot password for an unknown email returns 404',
      method: 'POST', path: '/api/auth/forgot', body: { email: 'unknown@booknest.test' },
      expected: { status: 404, json: { error: 'No account found with this email' } },
    },
    {
      id: 'S6-API-03', technique: 'EP', negative: true, title: 'Forgot password with an invalid email returns 400',
      method: 'POST', path: '/api/auth/forgot', body: { email: 'sara@' },
      expected: { status: 400, json: { error: 'Please enter a valid email' } },
    },
    {
      id: 'S6-API-04', technique: 'EP', title: 'Reset with the valid code returns 200',
      method: 'POST', path: '/api/auth/reset', body: { email: 'reset@booknest.test', code: '246810', newPassword: 'Brand1234', confirmPassword: 'Brand1234' },
      expected: { status: 200, json: { message: 'Password has been reset. You can log in now.' } },
    },
    {
      id: 'S6-API-05', technique: 'EP', negative: true, title: 'Reset with an expired code returns 400',
      method: 'POST', path: '/api/auth/reset', body: { email: 'expired@booknest.test', code: '135790', newPassword: 'Brand1234', confirmPassword: 'Brand1234' },
      expected: { status: 400, json: { error: 'Reset code has expired. Please request a new one.' } },
    },
    {
      id: 'S6-API-06', technique: 'EP', negative: true, title: 'Reset with a wrong code returns 400',
      method: 'POST', path: '/api/auth/reset', body: { email: 'reset@booknest.test', code: '000000', newPassword: 'Brand1234', confirmPassword: 'Brand1234' },
      expected: { status: 400, json: { error: 'Invalid reset code' } },
    },
    {
      id: 'S6-API-07', technique: 'EP', negative: true, title: 'Reset for an email with no account returns 404',
      method: 'POST', path: '/api/auth/reset', body: { email: 'nobody@booknest.test', code: '123456', newPassword: 'Brand1234', confirmPassword: 'Brand1234' },
      expected: { status: 404, json: { error: 'No account found with this email' } },
    },
    {
      id: 'S6-API-08', technique: 'BVA', negative: true, title: 'Reset code of 5 digits returns 400',
      method: 'POST', path: '/api/auth/reset', body: { email: 'reset@booknest.test', code: '12345', newPassword: 'Brand1234', confirmPassword: 'Brand1234' },
      expected: { status: 400, json: { error: 'Reset code must be exactly 6 digits' } },
    },
    {
      id: 'S6-API-09', technique: 'EP', negative: true, title: 'Missing confirmPassword returns 400',
      method: 'POST', path: '/api/auth/reset', body: { email: 'reset@booknest.test', code: '246810', newPassword: 'Brand1234' },
      expected: { status: 400, json: { error: 'Passwords do not match' } },
    },
    {
      id: 'S6-API-10', technique: 'BVA', title: 'New password of exactly 20 characters returns 200',
      method: 'POST', path: '/api/auth/reset', body: { email: 'reset@booknest.test', code: '246810', newPassword: 'Abcdefghij0987654321', confirmPassword: 'Abcdefghij0987654321' },
      expected: { status: 200, json: { message: 'Password has been reset. You can log in now.' } },
    },
  ],
};
