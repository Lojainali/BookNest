// S3 - Module: Search books - API test design (GET /api/books, GET /api/books/:id) - public, no login
const { book } = require('../../api-helpers');

module.exports = {
  student: 'S3',
  module: 'Search books',
  cases: [
    {
      id: 'S3-API-01', technique: 'EP', title: 'GET all books returns the 24 seeded books',
      method: 'GET', path: '/api/books',
      expected: { status: 200, json: { count: 24 } },
    },
    {
      id: 'S3-API-02', technique: 'EP', title: 'Search "code" returns 2 books',
      method: 'GET', path: '/api/books?q=code',
      expected: { status: 200, json: { count: 2, 'books.0.title': 'Clean Code' } },
    },
    {
      id: 'S3-API-03', technique: 'BVA', negative: true, title: 'Search text of 1 character returns 400',
      method: 'GET', path: '/api/books?q=c',
      expected: { status: 400, json: { error: 'Search text must be 2-50 characters' } },
    },
    {
      id: 'S3-API-04', technique: 'BVA', title: 'Price range 999-1000 (upper boundary) returns 2 books',
      method: 'GET', path: '/api/books?minPrice=999&maxPrice=1000',
      expected: { status: 200, json: { count: 2 } },
    },
    {
      id: 'S3-API-05', technique: 'BVA', negative: true, title: 'maxPrice=1000.01 (just above 1000) returns 400',
      method: 'GET', path: '/api/books?maxPrice=1000.01',
      expected: { status: 400, json: { error: 'Maximum price must be a number between 0 and 1000' } },
    },
    {
      id: 'S3-API-06', technique: 'EP', negative: true, title: 'Unknown category returns 400',
      method: 'GET', path: '/api/books?category=Poetry',
      expected: { status: 400, json: { error: 'Unknown category' } },
    },
    {
      id: 'S3-API-07', technique: 'EP', title: 'Category "History" returns 4 books',
      method: 'GET', path: '/api/books?category=History',
      expected: { status: 200, json: { count: 4 } },
    },
    {
      id: 'S3-API-08', technique: 'EP', title: 'GET one book by id returns its details',
      method: 'GET', path: `/api/books/${book(5)}`,
      expected: { status: 200, json: { 'book.title': 'The Alchemist', 'book.stock': 3 } },
    },
    {
      id: 'S3-API-09', technique: 'EP', negative: true, title: 'GET a book id that does not exist returns 404',
      method: 'GET', path: `/api/books/${book(99)}`,
      expected: { status: 404, json: { error: 'Book not found' } },
    },
    {
      id: 'S3-API-10', technique: 'EP', negative: true, title: 'GET a badly formed book id returns 404',
      method: 'GET', path: '/api/books/not-an-id',
      expected: { status: 404, json: { error: 'Book not found' } },
    },
  ],
};
