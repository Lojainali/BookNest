// S1 - Module: Signup - Selenium test design (EP + BVA)
// Rules: name 3-30 characters | valid, unused email | password 8-20 with letters and numbers | age 18-99
module.exports = {
  student: 'S1',
  module: 'Signup',
  page: 'signup.html',
  cases: [
    {
      id: 'S1-SEL-11', technique: 'EP', title: 'Sign up with all fields valid',
      action: 'signup', data: { name: 'Ali Mahmoud', email: 'ali@booknest.test', password: 'Ali12345', age: '25' },
      expected: { page: 'login.html', status: 'success', text: 'Account created successfully' },
    },
    {
      id: 'S1-SEL-12', technique: 'BVA', title: 'Name of 2 characters is rejected (just below minimum)',
      action: 'signup', data: { name: 'Al', email: 'al@booknest.test', password: 'Ali12345', age: '25' },
      expected: { status: 'error', text: 'Name must be 3-30 characters' },
    },
    {
      id: 'S1-SEL-13', technique: 'BVA', title: 'Name of 3 characters is accepted (minimum)',
      action: 'signup', data: { name: 'Ali', email: 'ali3@booknest.test', password: 'Ali12345', age: '25' },
      expected: { page: 'login.html', status: 'success', text: 'Account created successfully' },
    },
    {
      id: 'S1-SEL-14', technique: 'BVA', title: 'Name of 30 characters is accepted (maximum)',
      action: 'signup', data: { name: 'Mohamed Ahmed Abdelrahman Saad', email: 'mohamed30@booknest.test', password: 'Moh12345', age: '30' },
      expected: { page: 'login.html', status: 'success', text: 'Account created successfully' },
    },
    {
      id: 'S1-SEL-15', technique: 'BVA', title: 'Name of 31 characters is rejected (just above maximum)',
      action: 'signup', data: { name: 'Mohamed Ahmed Abdelrahman Saeed', email: 'mohamed31@booknest.test', password: 'Moh12345', age: '30' },
      expected: { status: 'error', text: 'Name must be 3-30 characters' },
    },
    {
      id: 'S1-SEL-16', technique: 'BVA', title: 'Age 17 is rejected (just below minimum)',
      action: 'signup', data: { name: 'Young User', email: 'young@booknest.test', password: 'Young123', age: '17' },
      expected: { status: 'error', text: 'Age must be a whole number between 18 and 99' },
    },
    {
      id: 'S1-SEL-17', technique: 'BVA', title: 'Age 18 is accepted (minimum)',
      action: 'signup', data: { name: 'Adult User', email: 'adult18@booknest.test', password: 'Adult123', age: '18' },
      expected: { page: 'login.html', status: 'success', text: 'Account created successfully' },
    },
    {
      id: 'S1-SEL-18', technique: 'BVA', title: 'Age 100 is rejected (just above maximum)',
      action: 'signup', data: { name: 'Old User', email: 'old100@booknest.test', password: 'Old12345', age: '100' },
      expected: { status: 'error', text: 'Age must be a whole number between 18 and 99' },
    },
    {
      id: 'S1-SEL-19', technique: 'EP', title: 'Email that is already registered is rejected',
      action: 'signup', data: { name: 'Sara Copy', email: 'sara@booknest.test', password: 'Sara5678', age: '22' },
      expected: { status: 'error', text: 'Email is already registered' },
    },
    {
      id: 'S1-SEL-20', technique: 'EP', title: 'Password with letters only (no numbers) is rejected',
      action: 'signup', data: { name: 'Letters Only', email: 'letters@booknest.test', password: 'Password', age: '22' },
      expected: { status: 'error', text: 'Password must contain letters and numbers' },
    },
  ],
};
