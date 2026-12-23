// S2 - Module: User profile - Selenium test design (EP + BVA)
// Rules: name 3-30 characters | phone exactly 11 digits starting with 01 | bio 0-150 characters | login required
// Seeded user sara: name "Sara Ahmed", phone 01012345678, bio "I love programming books."
const VALID = { name: 'Sara Ahmed', phone: '01012345678', bio: 'I love programming books.' };

module.exports = {
  student: 'S2',
  module: 'User profile',
  page: 'profile.html',
  cases: [
    {
      id: 'S2-SEL-01', technique: 'EP', title: 'Profile page shows the saved data of the logged-in user',
      user: 'sara', action: 'open', data: {},
      expected: { texts: { 'profile-email': 'sara@booknest.test' }, values: { 'profile-name': 'Sara Ahmed', 'profile-phone': '01012345678' } },
    },
    {
      id: 'S2-SEL-02', technique: 'EP', title: 'Update name, phone and bio with valid values',
      user: 'sara', action: 'update', data: { name: 'Sara Ahmed Ali', phone: '01112223334', bio: 'Reading every day.' },
      expected: { status: 'success', text: 'Profile updated successfully', texts: { 'nav-user': 'Hi, Sara Ahmed Ali' } },
    },
    {
      id: 'S2-SEL-03', technique: 'BVA', title: 'Bio of exactly 150 characters is accepted (maximum)',
      user: 'sara', action: 'update', data: { ...VALID, bio: 'B'.repeat(150) },
      expected: { status: 'success', text: 'Profile updated successfully', texts: { 'bio-counter': '150/150' } },
    },
    {
      id: 'S2-SEL-04', technique: 'BVA', title: 'Bio of 151 characters is rejected (just above maximum)',
      user: 'sara', action: 'update', data: { ...VALID, bio: 'B'.repeat(151) },
      expected: { status: 'error', text: 'Bio must be at most 150 characters' },
    },
    {
      id: 'S2-SEL-05', technique: 'BVA', title: 'Phone of 10 digits is rejected (just below 11)',
      user: 'sara', action: 'update', data: { ...VALID, phone: '0101234567' },
      expected: { status: 'error', text: 'Phone must be 11 digits and start with 01' },
    },
    {
      id: 'S2-SEL-06', technique: 'BVA', title: 'Phone of 12 digits is rejected (just above 11)',
      user: 'sara', action: 'update', data: { ...VALID, phone: '010123456789' },
      expected: { status: 'error', text: 'Phone must be 11 digits and start with 01' },
    },
    {
      id: 'S2-SEL-07', technique: 'EP', title: 'Phone that does not start with 01 is rejected',
      user: 'sara', action: 'update', data: { ...VALID, phone: '02012345678' },
      expected: { status: 'error', text: 'Phone must be 11 digits and start with 01' },
    },
    {
      id: 'S2-SEL-08', technique: 'BVA', title: 'Name of 2 characters is rejected (just below minimum)',
      user: 'sara', action: 'update', data: { ...VALID, name: 'Sa' },
      expected: { status: 'error', text: 'Name must be 3-30 characters' },
    },
    {
      id: 'S2-SEL-09', technique: 'EP', title: '"Remove bio" clears the bio',
      user: 'sara', action: 'removeBio', data: {},
      expected: { status: 'success', text: 'Bio removed', values: { 'profile-bio': '' }, texts: { 'bio-counter': '0/150' } },
    },
    {
      id: 'S2-SEL-10', technique: 'EP', title: 'Visitor who is not logged in is sent to the login page',
      action: 'openLoggedOut', data: {},
      expected: { page: 'login.html', status: 'error', text: 'Please log in first' },
    },
  ],
};
