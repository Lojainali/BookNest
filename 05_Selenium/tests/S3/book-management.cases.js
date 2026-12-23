// S3 - Module: Book management (admin) - Selenium test design (EP + BVA)
// Rules: title 3-100 | author 3-50 | category from the list | price 1-1000 | stock whole number 0-500 |
//        title must be unique | admins only
const { book } = require('../../helpers');

const NEW_BOOK = {
  title: 'Clean Architecture', author: 'Robert C. Martin', category: 'Programming', price: '400', stock: '12', description: 'Software structure and design.',
};

module.exports = {
  student: 'S3',
  module: 'Book management (admin)',
  page: 'admin.html',
  cases: [
    {
      id: 'S3-SEL-11', technique: 'EP', title: 'Admin adds a book with valid data',
      user: 'admin', action: 'addBook', data: NEW_BOOK,
      expected: { status: 'success', text: 'Book added successfully', texts: { 'admin-count': '25' } },
    },
    {
      id: 'S3-SEL-12', technique: 'BVA', title: 'Price 1 is accepted (minimum)',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, title: 'Pocket Guide', price: '1' },
      expected: { status: 'success', text: 'Book added successfully' },
    },
    {
      id: 'S3-SEL-13', technique: 'BVA', title: 'Price 0 is rejected (just below minimum)',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, price: '0' },
      expected: { status: 'error', text: 'Price must be a number between 1 and 1000' },
    },
    {
      id: 'S3-SEL-14', technique: 'BVA', title: 'Price 1000 is accepted (maximum)',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, title: 'Rare Collector Edition', price: '1000' },
      expected: { status: 'success', text: 'Book added successfully' },
    },
    {
      id: 'S3-SEL-15', technique: 'BVA', title: 'Price 1001 is rejected (just above maximum)',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, price: '1001' },
      expected: { status: 'error', text: 'Price must be a number between 1 and 1000' },
    },
    {
      id: 'S3-SEL-16', technique: 'BVA', title: 'Stock 501 is rejected (just above maximum)',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, stock: '501' },
      expected: { status: 'error', text: 'Stock must be a whole number between 0 and 500' },
    },
    {
      id: 'S3-SEL-17', technique: 'BVA', title: 'Title of 2 characters is rejected (just below minimum)',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, title: 'AI' },
      expected: { status: 'error', text: 'Title must be 3-100 characters' },
    },
    {
      id: 'S3-SEL-18', technique: 'EP', title: 'Title that already exists is rejected',
      user: 'admin', action: 'addBook', data: { ...NEW_BOOK, title: 'Clean Code' },
      expected: { status: 'error', text: 'A book with this title already exists' },
    },
    {
      id: 'S3-SEL-19', technique: 'EP', title: 'Admin edits the price of an existing book',
      user: 'admin', action: 'editPrice', data: { bookId: book(1), price: '375' },
      expected: { status: 'success', text: 'Book updated successfully', texts: { 'admin-books': '375.00 EGP' } },
    },
    {
      id: 'S3-SEL-20', technique: 'EP', title: 'Admin deletes a book',
      user: 'admin', action: 'deleteBook', data: { bookId: book(6) },
      expected: { status: 'success', text: 'Book deleted successfully', texts: { 'admin-count': '23' } },
    },
  ],
};
