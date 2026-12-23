// S3 - Module: Book management (admin) - API test design (GET/POST /api/admin/books, PUT/DELETE /api/admin/books/:id)
const { book } = require('../../api-helpers');

const NEW_BOOK = {
  title: 'The Clean Coder', author: 'Robert C. Martin', category: 'Programming', price: 320, stock: 15, description: 'Professional conduct for programmers.',
};

module.exports = {
  student: 'S3',
  module: 'Book management (admin)',
  cases: [
    {
      id: 'S3-API-11', technique: 'EP', title: 'Admin GET all books returns 24 books',
      method: 'GET', path: '/api/admin/books', user: 'admin',
      expected: { status: 200, json: { count: 24 } },
    },
    {
      id: 'S3-API-12', technique: 'EP', negative: true, title: 'Normal user GET admin books returns 403',
      method: 'GET', path: '/api/admin/books', user: 'sara',
      expected: { status: 403, json: { error: 'Admins only' } },
    },
    {
      id: 'S3-API-13', technique: 'EP', negative: true, title: 'GET admin books without a token returns 401',
      method: 'GET', path: '/api/admin/books',
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S3-API-14', technique: 'EP', title: 'Admin POST a valid book returns 201',
      method: 'POST', path: '/api/admin/books', user: 'admin', body: NEW_BOOK,
      expected: { status: 201, json: { message: 'Book added successfully', 'book.title': 'The Clean Coder' } },
    },
    {
      id: 'S3-API-15', technique: 'BVA', title: 'Author of 50 characters (maximum) returns 201',
      method: 'POST', path: '/api/admin/books', user: 'admin', body: { ...NEW_BOOK, title: 'Long Author Book', author: 'A'.repeat(50) },
      expected: { status: 201, json: { message: 'Book added successfully' } },
    },
    {
      id: 'S3-API-16', technique: 'BVA', negative: true, title: 'Author of 51 characters returns 400',
      method: 'POST', path: '/api/admin/books', user: 'admin', body: { ...NEW_BOOK, author: 'A'.repeat(51) },
      expected: { status: 400, json: { error: 'Author must be 3-50 characters' } },
    },
    {
      id: 'S3-API-17', technique: 'EP', negative: true, title: 'Existing title in different letter case returns 409',
      method: 'POST', path: '/api/admin/books', user: 'admin', body: { ...NEW_BOOK, title: 'clean code' },
      expected: { status: 409, json: { error: 'A book with this title already exists' } },
    },
    {
      id: 'S3-API-18', technique: 'EP', title: 'Admin PUT updates the price of a book',
      method: 'PUT', path: `/api/admin/books/${book(2)}`, user: 'admin',
      body: { title: 'The Pragmatic Programmer', author: 'David Thomas', category: 'Programming', price: 450, stock: 10 },
      expected: { status: 200, json: { message: 'Book updated successfully', 'book.price': 450 } },
    },
    {
      id: 'S3-API-19', technique: 'EP', negative: true, title: 'PUT a book id that does not exist returns 404',
      method: 'PUT', path: `/api/admin/books/${book(99)}`, user: 'admin', body: NEW_BOOK,
      expected: { status: 404, json: { error: 'Book not found' } },
    },
    {
      id: 'S3-API-20', technique: 'EP', title: 'Admin DELETE a book returns 200',
      method: 'DELETE', path: `/api/admin/books/${book(6)}`, user: 'admin',
      expected: { status: 200, json: { message: 'Book deleted successfully' } },
    },
  ],
};
