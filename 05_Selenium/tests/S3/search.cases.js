// S3 - Module: Search books - Selenium test design (EP + BVA)
// Rules: search text 2-50 characters (empty = all books) | min/max price 0-1000 | min <= max
// Seeded catalogue: 24 books, prices 85-1000 EGP
module.exports = {
  student: 'S3',
  module: 'Search books',
  page: 'index.html',
  cases: [
    {
      id: 'S3-SEL-01', technique: 'EP', title: 'Search with no filters lists all 24 books',
      action: 'search', data: { text: '', min: '', max: '' },
      expected: { texts: { 'result-count': '24 books found' } },
    },
    {
      id: 'S3-SEL-02', technique: 'BVA', title: 'Search text of 2 characters "Co" is accepted (minimum)',
      action: 'search', data: { text: 'Co', min: '', max: '' },
      expected: { texts: { 'result-count': '7 books found' } },
    },
    {
      id: 'S3-SEL-03', technique: 'BVA', title: 'Search text of 1 character is rejected (just below minimum)',
      action: 'search', data: { text: 'C', min: '', max: '' },
      expected: { status: 'error', text: 'Search text must be 2-50 characters' },
    },
    {
      id: 'S3-SEL-04', technique: 'BVA', title: 'Search text of 50 characters is accepted (maximum)',
      action: 'search', data: { text: 'z'.repeat(50), min: '', max: '' },
      expected: { texts: { 'result-count': 'No books found' } },
    },
    {
      id: 'S3-SEL-05', technique: 'BVA', title: 'Search text of 51 characters is rejected (just above maximum)',
      action: 'search', data: { text: 'z'.repeat(51), min: '', max: '' },
      expected: { status: 'error', text: 'Search text must be 2-50 characters' },
    },
    {
      id: 'S3-SEL-06', technique: 'EP', title: 'Search by author name finds the book',
      action: 'search', data: { text: 'Orwell', min: '', max: '' },
      expected: { texts: { 'result-count': '1 book found' }, counts: { '[data-testid="book-card"]': 1 } },
    },
    {
      id: 'S3-SEL-07', technique: 'BVA', title: 'Maximum price 1000 is accepted (upper boundary)',
      action: 'search', data: { text: '', min: '', max: '1000' },
      expected: { texts: { 'result-count': '24 books found' } },
    },
    {
      id: 'S3-SEL-08', technique: 'BVA', title: 'Maximum price 1001 is rejected (just above boundary)',
      action: 'search', data: { text: '', min: '', max: '1001' },
      expected: { status: 'error', text: 'Maximum price must be a number between 0 and 1000' },
    },
    {
      id: 'S3-SEL-09', technique: 'BVA', title: 'Minimum price -1 is rejected (just below boundary)',
      action: 'search', data: { text: '', min: '-1', max: '' },
      expected: { status: 'error', text: 'Minimum price must be a number between 0 and 1000' },
    },
    {
      id: 'S3-SEL-10', technique: 'EP', title: 'Minimum price greater than maximum price is rejected',
      action: 'search', data: { text: '', min: '500', max: '100' },
      expected: { status: 'error', text: 'Minimum price cannot be greater than maximum price' },
    },
  ],
};
