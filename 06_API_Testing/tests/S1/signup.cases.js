// S1 - Module: Signup - API test design (POST /api/auth/signup)
module.exports = {
  student: 'S1',
  module: 'Signup',
  cases: [
    {
      id: 'S1-API-11', technique: 'EP', title: 'Valid signup returns 201 and saves the email in lower case',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Laila Samir', email: 'Laila@BookNest.test', password: 'Laila2026', age: 24 },
      expected: { status: 201, json: { message: 'Account created successfully', 'user.email': 'laila@booknest.test' } },
    },
    {
      id: 'S1-API-12', technique: 'BVA', title: 'Name of 4 characters (minimum + 1) returns 201',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Mona', email: 'mona@booknest.test', password: 'Mona2026', age: 30 },
      expected: { status: 201, json: { 'user.name': 'Mona' } },
    },
    {
      id: 'S1-API-13', technique: 'BVA', title: 'Name of 29 characters (maximum - 1) returns 201',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Mohamed Ahmed Abdelrahman Sad', email: 'm29@booknest.test', password: 'Moh2026x', age: 40 },
      expected: { status: 201, json: { 'user.name': 'Mohamed Ahmed Abdelrahman Sad' } },
    },
    {
      id: 'S1-API-14', technique: 'BVA', title: 'All fields at their minimum valid values return 201',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Ola', email: 'ola@booknest.test', password: 'Abcdefg1', age: 18 },
      expected: { status: 201, json: { 'user.age': 18 } },
    },
    {
      id: 'S1-API-15', technique: 'BVA', title: 'All fields at their maximum valid values return 201',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Mariam Abdelrahman Mostafa Ali', email: 'mariam@booknest.test', password: 'Abcdefghij0123456789', age: 99 },
      expected: { status: 201, json: { 'user.age': 99 } },
    },
    {
      id: 'S1-API-16', technique: 'EP', negative: true, title: 'Password with numbers only returns 400',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Digits Only', email: 'digits@booknest.test', password: '12345678', age: 25 },
      expected: { status: 400, json: { error: 'Password must contain letters and numbers' } },
    },
    {
      id: 'S1-API-17', technique: 'EP', negative: true, title: 'Negative age returns 400',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Minus Age', email: 'minus@booknest.test', password: 'Minus123', age: -5 },
      expected: { status: 400, json: { error: 'Age must be a whole number between 18 and 99' } },
    },
    {
      id: 'S1-API-18', technique: 'EP', negative: true, title: 'Registered email in upper case returns 409',
      method: 'POST', path: '/api/auth/signup', body: { name: 'Sara Again', email: 'SARA@BOOKNEST.TEST', password: 'Sara9999', age: 21 },
      expected: { status: 409, json: { error: 'Email is already registered' } },
    },
    {
      id: 'S1-API-19', technique: 'EP', negative: true, title: 'Missing email field returns 400',
      method: 'POST', path: '/api/auth/signup', body: { name: 'No Email', password: 'NoMail123', age: 25 },
      expected: { status: 400, json: { error: 'Please enter a valid email' } },
    },
    {
      id: 'S1-API-20', technique: 'EP', negative: true, title: 'Name sent as a number (wrong type) returns 400',
      method: 'POST', path: '/api/auth/signup', body: { name: 12345, email: 'number@booknest.test', password: 'Number123', age: 25 },
      expected: { status: 400, json: { error: 'Name must be 3-30 characters' } },
    },
  ],
};
