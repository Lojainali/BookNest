// S2 - Module: User profile - API test design (GET/PUT /api/profile, DELETE /api/profile/bio)
module.exports = {
  student: 'S2',
  module: 'User profile',
  cases: [
    {
      id: 'S2-API-01', technique: 'EP', title: 'GET profile with a valid token returns the saved data',
      method: 'GET', path: '/api/profile', user: 'sara',
      expected: { status: 200, json: { 'user.email': 'sara@booknest.test', 'user.phone': '01012345678' } },
    },
    {
      id: 'S2-API-02', technique: 'EP', negative: true, title: 'GET profile without a token returns 401',
      method: 'GET', path: '/api/profile',
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S2-API-03', technique: 'EP', negative: true, title: 'GET profile with an expired token returns 401',
      method: 'GET', path: '/api/profile', token: 'expired-session-token',
      expected: { status: 401, json: { error: 'Session expired. Please log in again.' } },
    },
    {
      id: 'S2-API-04', technique: 'EP', title: 'PUT profile with valid data returns 200 and saves it',
      method: 'PUT', path: '/api/profile', user: 'sara', body: { name: 'Sara A.', phone: '01223344556', bio: 'Updated through the API.' },
      expected: { status: 200, json: { message: 'Profile updated successfully', 'user.phone': '01223344556' } },
    },
    {
      id: 'S2-API-05', technique: 'BVA', title: 'Name of 4 characters (minimum + 1) returns 200',
      method: 'PUT', path: '/api/profile', user: 'sara', body: { name: 'Sara', phone: '01012345678', bio: '' },
      expected: { status: 200, json: { 'user.name': 'Sara' } },
    },
    {
      id: 'S2-API-06', technique: 'BVA', title: 'Name of 29 characters (maximum - 1) returns 200',
      method: 'PUT', path: '/api/profile', user: 'sara', body: { name: 'Sara Ahmed Mohamed Abdelrahma', phone: '01012345678', bio: '' },
      expected: { status: 200, json: { 'user.name': 'Sara Ahmed Mohamed Abdelrahma' } },
    },
    {
      id: 'S2-API-07', technique: 'EP', negative: true, title: 'Empty phone returns 400',
      method: 'PUT', path: '/api/profile', user: 'sara', body: { name: 'Sara Ahmed', phone: '', bio: '' },
      expected: { status: 400, json: { error: 'Phone must be 11 digits and start with 01' } },
    },
    {
      id: 'S2-API-08', technique: 'BVA', negative: true, title: 'Bio of 151 characters returns 400',
      method: 'PUT', path: '/api/profile', user: 'sara', body: { name: 'Sara Ahmed', phone: '01012345678', bio: 'x'.repeat(151) },
      expected: { status: 400, json: { error: 'Bio must be at most 150 characters' } },
    },
    {
      id: 'S2-API-09', technique: 'EP', title: 'DELETE bio returns 200 and an empty bio',
      method: 'DELETE', path: '/api/profile/bio', user: 'sara',
      expected: { status: 200, json: { message: 'Bio removed', 'user.bio': '' } },
    },
    {
      id: 'S2-API-10', technique: 'EP', negative: true, title: 'PUT profile without a token returns 401',
      method: 'PUT', path: '/api/profile', body: { name: 'Hacker', phone: '01012345678', bio: '' },
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
  ],
};
