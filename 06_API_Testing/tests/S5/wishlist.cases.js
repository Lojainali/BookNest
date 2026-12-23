// S5 - Module: Wishlist - API test design (GET/POST /api/wishlist, DELETE /api/wishlist/:bookId, POST .../move-to-cart)
const { book } = require('../../api-helpers');

module.exports = {
  student: 'S5',
  module: 'Wishlist',
  cases: [
    {
      id: 'S5-API-11', technique: 'EP', title: 'GET wishlist returns the saved books and the maximum',
      method: 'GET', path: '/api/wishlist', user: 'sara',
      expected: { status: 200, json: { count: 2, max: 20 } },
    },
    {
      id: 'S5-API-12', technique: 'EP', negative: true, title: 'GET wishlist without a token returns 401',
      method: 'GET', path: '/api/wishlist',
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S5-API-13', technique: 'EP', title: 'POST a new book returns 201',
      method: 'POST', path: '/api/wishlist', user: 'sara', body: { bookId: book(5) },
      expected: { status: 201, json: { message: 'Added to wishlist', count: 3 } },
    },
    {
      id: 'S5-API-14', technique: 'BVA', title: 'POST the 20th book (maximum) returns 201',
      method: 'POST', path: '/api/wishlist', user: 'wish19', body: { bookId: book(21) },
      expected: { status: 201, json: { count: 20 } },
    },
    {
      id: 'S5-API-15', technique: 'BVA', negative: true, title: 'POST a 21st book returns 400',
      method: 'POST', path: '/api/wishlist', user: 'wish20', body: { bookId: book(21) },
      expected: { status: 400, json: { error: 'Wishlist can hold at most 20 books' } },
    },
    {
      id: 'S5-API-16', technique: 'EP', negative: true, title: 'POST a book that is already saved returns 409',
      method: 'POST', path: '/api/wishlist', user: 'sara', body: { bookId: book(2) },
      expected: { status: 409, json: { error: 'Book is already in your wishlist' } },
    },
    {
      id: 'S5-API-17', technique: 'EP', negative: true, title: 'POST a book that does not exist returns 404',
      method: 'POST', path: '/api/wishlist', user: 'sara', body: { bookId: book(99) },
      expected: { status: 404, json: { error: 'Book not found' } },
    },
    {
      id: 'S5-API-18', technique: 'EP', title: 'DELETE a saved book returns 200',
      method: 'DELETE', path: `/api/wishlist/${book(2)}`, user: 'sara',
      expected: { status: 200, json: { message: 'Removed from wishlist', count: 1 } },
    },
    {
      id: 'S5-API-19', technique: 'EP', negative: true, title: 'DELETE a book that is not in the wishlist returns 404',
      method: 'DELETE', path: `/api/wishlist/${book(9)}`, user: 'sara',
      expected: { status: 404, json: { error: 'Book is not in your wishlist' } },
    },
    {
      id: 'S5-API-20', technique: 'EP', title: 'POST move-to-cart moves the book and returns 200',
      method: 'POST', path: `/api/wishlist/${book(4)}/move-to-cart`, user: 'sara',
      expected: { status: 200, json: { message: 'Moved to cart', count: 1 } },
    },
  ],
};
