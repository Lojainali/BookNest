// S4 - Module: Cart - API test design (GET/POST /api/cart, PATCH/DELETE /api/cart/:bookId)
const { book } = require('../../api-helpers');

module.exports = {
  student: 'S4',
  module: 'Cart',
  cases: [
    {
      id: 'S4-API-01', technique: 'EP', title: 'GET cart returns items, subtotal, shipping and total',
      method: 'GET', path: '/api/cart', user: 'sara',
      expected: { status: 200, json: { count: 2, subtotal: 700, shipping: 0, total: 700 } },
    },
    {
      id: 'S4-API-02', technique: 'EP', negative: true, title: 'GET cart without a token returns 401',
      method: 'GET', path: '/api/cart',
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S4-API-03', technique: 'BVA', title: 'Subtotal 499 (just below 500) adds 50 EGP shipping',
      method: 'POST', path: '/api/cart', user: 'omar', body: { bookId: book(12), quantity: 1 },
      expected: { status: 201, json: { message: 'Added to cart', 'cart.subtotal': 499, 'cart.shipping': 50, 'cart.total': 549 } },
    },
    {
      id: 'S4-API-04', technique: 'BVA', title: 'Subtotal 501 (just above 500) has free shipping',
      method: 'POST', path: '/api/cart', user: 'omar', body: { bookId: book(14), quantity: 1 },
      expected: { status: 201, json: { 'cart.subtotal': 501, 'cart.shipping': 0 } },
    },
    {
      id: 'S4-API-05', technique: 'EP', negative: true, title: 'POST a book that does not exist returns 404',
      method: 'POST', path: '/api/cart', user: 'omar', body: { bookId: book(99), quantity: 1 },
      expected: { status: 404, json: { error: 'Book not found' } },
    },
    {
      id: 'S4-API-06', technique: 'EP', negative: true, title: 'POST without a quantity returns 400',
      method: 'POST', path: '/api/cart', user: 'omar', body: { bookId: book(3) },
      expected: { status: 400, json: { error: 'Quantity must be a whole number between 1 and 10' } },
    },
    {
      id: 'S4-API-07', technique: 'EP', title: 'PATCH quantity of a cart line to 5 returns the new subtotal',
      method: 'PATCH', path: `/api/cart/${book(1)}`, user: 'sara', body: { quantity: 5 },
      expected: { status: 200, json: { message: 'Cart updated', 'cart.subtotal': 1750 } },
    },
    {
      id: 'S4-API-08', technique: 'EP', negative: true, title: 'PATCH a book that is not in the cart returns 404',
      method: 'PATCH', path: `/api/cart/${book(3)}`, user: 'sara', body: { quantity: 2 },
      expected: { status: 404, json: { error: 'Book is not in your cart' } },
    },
    {
      id: 'S4-API-09', technique: 'BVA', negative: true, title: 'PATCH quantity 0 returns 400',
      method: 'PATCH', path: `/api/cart/${book(1)}`, user: 'sara', body: { quantity: 0 },
      expected: { status: 400, json: { error: 'Quantity must be a whole number between 1 and 10' } },
    },
    {
      id: 'S4-API-10', technique: 'EP', title: 'DELETE a cart line returns an empty cart',
      method: 'DELETE', path: `/api/cart/${book(1)}`, user: 'sara',
      expected: { status: 200, json: { message: 'Removed from cart', 'cart.count': 0 } },
    },
  ],
};
