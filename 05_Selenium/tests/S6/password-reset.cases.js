// S6 - Module: Password reset - Selenium test design (EP + BVA)
// Rules: code exactly 6 digits, valid for 10 minutes | new password 8-20 with letters and numbers |
//        confirmation must match | email must belong to an account
// Seeded: reset@booknest.test has the valid code 246810, expired@booknest.test has the expired code 135790
module.exports = {
  student: 'S6',
  module: 'Password reset',
  page: 'forgot.html',
  cases: [
    {
      id: 'S6-SEL-01', technique: 'EP', title: 'Request a reset code for a registered email',
      action: 'requestCode', data: { email: 'sara@booknest.test' },
      expected: { status: 'success', text: 'Reset code sent to your email', texts: { 'demo-code': 'your reset code is' } },
    },
    {
      id: 'S6-SEL-02', technique: 'EP', title: 'Request a reset code for an unregistered email',
      action: 'requestCode', data: { email: 'ghost@booknest.test' },
      expected: { status: 'error', text: 'No account found with this email' },
    },
    {
      id: 'S6-SEL-03', technique: 'EP', title: 'Full flow: request a code, then use it to set a new password',
      action: 'requestAndReset', data: { email: 'sara@booknest.test', newPassword: 'NewPass123', confirm: 'NewPass123' },
      expected: { page: 'login.html', status: 'success', text: 'Password has been reset' },
    },
    {
      id: 'S6-SEL-04', technique: 'EP', title: 'Reset with the valid seeded code',
      action: 'reset', data: { email: 'reset@booknest.test', code: '246810', newPassword: 'Fresh1234', confirm: 'Fresh1234' },
      expected: { page: 'login.html', status: 'success', text: 'Password has been reset' },
    },
    {
      id: 'S6-SEL-05', technique: 'BVA', title: 'Reset code of 5 digits is rejected (just below 6)',
      action: 'reset', data: { email: 'reset@booknest.test', code: '24681', newPassword: 'Fresh1234', confirm: 'Fresh1234' },
      expected: { status: 'error', text: 'Reset code must be exactly 6 digits' },
    },
    {
      id: 'S6-SEL-06', technique: 'BVA', title: 'Reset code of 7 digits is rejected (just above 6)',
      action: 'reset', data: { email: 'reset@booknest.test', code: '2468101', newPassword: 'Fresh1234', confirm: 'Fresh1234' },
      expected: { status: 'error', text: 'Reset code must be exactly 6 digits' },
    },
    {
      id: 'S6-SEL-07', technique: 'EP', title: 'Wrong 6-digit code is rejected',
      action: 'reset', data: { email: 'reset@booknest.test', code: '111111', newPassword: 'Fresh1234', confirm: 'Fresh1234' },
      expected: { status: 'error', text: 'Invalid reset code' },
    },
    {
      id: 'S6-SEL-08', technique: 'EP', title: 'Expired code (older than 10 minutes) is rejected',
      action: 'reset', data: { email: 'expired@booknest.test', code: '135790', newPassword: 'Fresh1234', confirm: 'Fresh1234' },
      expected: { status: 'error', text: 'Reset code has expired' },
    },
    {
      id: 'S6-SEL-09', technique: 'EP', title: 'Confirmation that does not match the new password is rejected',
      action: 'reset', data: { email: 'reset@booknest.test', code: '246810', newPassword: 'Fresh1234', confirm: 'Fresh4321' },
      expected: { status: 'error', text: 'Passwords do not match' },
    },
    {
      id: 'S6-SEL-10', technique: 'BVA', title: 'New password of 7 characters is rejected (just below minimum)',
      action: 'reset', data: { email: 'reset@booknest.test', code: '246810', newPassword: 'Short12', confirm: 'Short12' },
      expected: { status: 'error', text: 'Password must be 8-20 characters' },
    },
  ],
};
