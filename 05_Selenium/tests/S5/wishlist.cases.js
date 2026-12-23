// S5 - Module: Wishlist - Selenium test design (EP + BVA)
// Rules: at most 20 books | no duplicates | remove | move to cart (respects stock) | login required
// Seeded: sara has 2 books (book 2, book 4), wish19 has 19 books, wish20 has 20 books, omar has none
const { book } = require('../../helpers');

module.exports = {
  student: 'S5',
  module: 'Wishlist',
  page: 'book.html / wishlist.html',
  cases: [
    {
      id: 'S5-SEL-11', technique: 'EP', title: 'Add a new book to the wishlist',
      user: 'sara', action: 'addToWishlist', data: { bookId: book(5) },
      expected: { status: 'success', text: 'Added to wishlist (3/20)' },
    },
    {
      id: 'S5-SEL-12', technique: 'EP', title: 'Adding a book that is already in the wishlist is rejected',
      user: 'sara', action: 'addToWishlist', data: { bookId: book(2) },
      expected: { status: 'error', text: 'Book is already in your wishlist' },
    },
    {
      id: 'S5-SEL-13', technique: 'BVA', title: 'Adding the 20th book is accepted (maximum)',
      user: 'wish19', action: 'addToWishlist', data: { bookId: book(21) },
      expected: { status: 'success', text: 'Added to wishlist (20/20)' },
    },
    {
      id: 'S5-SEL-14', technique: 'BVA', title: 'Adding a 21st book is rejected (just above maximum)',
      user: 'wish20', action: 'addToWishlist', data: { bookId: book(21) },
      expected: { status: 'error', text: 'Wishlist can hold at most 20 books' },
    },
    {
      id: 'S5-SEL-15', technique: 'EP', title: 'Wishlist page lists the saved books',
      user: 'sara', action: 'openWishlist', data: {},
      expected: { texts: { 'wishlist-count': '2 / 20 books', 'wishlist-items': 'The Pragmatic Programmer' } },
    },
    {
      id: 'S5-SEL-16', technique: 'EP', title: 'Remove a book from the wishlist page',
      user: 'sara', action: 'removeFromWishlist', data: { bookId: book(2) },
      expected: { status: 'success', text: 'Removed from wishlist', texts: { 'wishlist-count': '1 / 20 books' } },
    },
    {
      id: 'S5-SEL-17', technique: 'EP', title: 'Move a book from the wishlist to the cart',
      user: 'sara', action: 'moveToCart', data: { bookId: book(4) },
      expected: { status: 'success', text: 'Moved to cart', texts: { 'wishlist-count': '1 / 20 books', 'nav-cart-count': '3' } },
    },
    {
      id: 'S5-SEL-18', technique: 'EP', title: 'Moving an out-of-stock book to the cart is rejected',
      user: 'sara', setup: [{ user: 'sara', method: 'POST', path: '/wishlist', body: { bookId: book(6) } }],
      pre: 'Out-of-stock book "1984" was added to sara\'s wishlist through the API',
      action: 'moveToCart', data: { bookId: book(6) },
      expected: { status: 'error', text: 'This book is out of stock' },
    },
    {
      id: 'S5-SEL-19', technique: 'EP', title: 'Visitor who is not logged in cannot add to the wishlist',
      action: 'addToWishlist', data: { bookId: book(5) },
      expected: { status: 'error', text: 'Please log in first' },
    },
    {
      id: 'S5-SEL-20', technique: 'BVA', title: 'Empty wishlist (0 books, lower boundary) shows a message',
      user: 'omar', action: 'openWishlist', data: {},
      expected: { texts: { 'wishlist-count': '0 / 20 books', 'wishlist-empty': 'Your wishlist is empty' } },
    },
  ],
};
