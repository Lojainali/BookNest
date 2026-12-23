// S4 - Module: Cart - Selenium test design (EP + BVA)
// Rules: quantity whole number 1-10 | not more than the stock | at most 10 copies of one book | login required
// Seeded: omar has an empty cart, sara has 2 x "Clean Code" (700 EGP);
//         book 5 "The Alchemist" has stock 3, book 6 "1984" is out of stock
const { book } = require('../../helpers');

module.exports = {
  student: 'S4',
  module: 'Cart',
  page: 'book.html / cart.html',
  cases: [
    {
      id: 'S4-SEL-01', technique: 'BVA', title: 'Add 1 copy (minimum quantity) to an empty cart',
      user: 'omar', action: 'addToCart', data: { bookId: book(3), quantity: '1' },
      expected: { status: 'success', text: 'Added to cart. Cart now has 1 item(s).', texts: { 'nav-cart-count': '1' } },
    },
    {
      id: 'S4-SEL-02', technique: 'BVA', title: 'Add 10 copies (maximum quantity)',
      user: 'omar', action: 'addToCart', data: { bookId: book(3), quantity: '10' },
      expected: { status: 'success', text: 'Cart now has 10 item(s)' },
    },
    {
      id: 'S4-SEL-03', technique: 'BVA', title: 'Quantity 11 is rejected (just above maximum)',
      user: 'omar', action: 'addToCart', data: { bookId: book(3), quantity: '11' },
      expected: { status: 'error', text: 'Quantity must be a whole number between 1 and 10' },
    },
    {
      id: 'S4-SEL-04', technique: 'BVA', title: 'Quantity 0 is rejected (just below minimum)',
      user: 'omar', action: 'addToCart', data: { bookId: book(3), quantity: '0' },
      expected: { status: 'error', text: 'Quantity must be a whole number between 1 and 10' },
    },
    {
      id: 'S4-SEL-05', technique: 'BVA', title: 'Quantity equal to the stock (3 of 3) is accepted',
      user: 'omar', action: 'addToCart', data: { bookId: book(5), quantity: '3' },
      expected: { status: 'success', text: 'Cart now has 3 item(s)' },
    },
    {
      id: 'S4-SEL-06', technique: 'BVA', title: 'Quantity one more than the stock (4 of 3) is rejected',
      user: 'omar', action: 'addToCart', data: { bookId: book(5), quantity: '4' },
      expected: { status: 'error', text: 'Only 3 left in stock' },
    },
    {
      id: 'S4-SEL-07', technique: 'EP', title: 'Out-of-stock book cannot be added',
      user: 'omar', action: 'addToCart', data: { bookId: book(6), quantity: '1' },
      expected: { status: 'error', text: 'This book is out of stock' },
    },
    {
      id: 'S4-SEL-08', technique: 'EP', title: 'Visitor who is not logged in cannot add to cart',
      action: 'addToCart', data: { bookId: book(3), quantity: '1' },
      expected: { status: 'error', text: 'Please log in first' },
    },
    {
      id: 'S4-SEL-09', technique: 'EP', title: 'Change the quantity on the cart page (2 -> 3)',
      user: 'sara', action: 'updateQuantity', data: { bookId: book(1), quantity: '3' },
      expected: { status: 'success', text: 'Cart updated', texts: { 'cart-subtotal': '1050.00 EGP' } },
    },
    {
      id: 'S4-SEL-10', technique: 'EP', title: 'Remove the only book from the cart',
      user: 'sara', action: 'removeItem', data: { bookId: book(1) },
      expected: { status: 'success', text: 'Removed from cart', texts: { 'cart-empty': 'Your cart is empty' } },
    },
  ],
};
