// S5 - Module: Reviews - Selenium test design (EP + BVA)
// Rules: rating whole number 1-5 | comment 5-200 characters | one review per user per book | login required
// Seeded: sara has NOT reviewed book 2 yet, but already reviewed book 1
const { book } = require('../../helpers');

module.exports = {
  student: 'S5',
  module: 'Reviews',
  page: 'book.html',
  cases: [
    {
      id: 'S5-SEL-01', technique: 'EP', title: 'Post a valid review on a book with no reviews',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '4', comment: 'Very practical advice.' },
      expected: { status: 'success', text: 'Review added successfully', texts: { 'review-count': '1', 'avg-rating': '4' } },
    },
    {
      id: 'S5-SEL-02', technique: 'BVA', title: 'Rating 0 is rejected (just below minimum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '0', comment: 'Not for me at all.' },
      expected: { status: 'error', text: 'Rating must be a whole number between 1 and 5' },
    },
    {
      id: 'S5-SEL-03', technique: 'BVA', title: 'Rating 1 is accepted (minimum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '1', comment: 'Too long for me.' },
      expected: { status: 'success', text: 'Review added successfully', texts: { 'avg-rating': '1' } },
    },
    {
      id: 'S5-SEL-04', technique: 'BVA', title: 'Rating 5 is accepted (maximum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '5', comment: 'Best book I read this year.' },
      expected: { status: 'success', text: 'Review added successfully', texts: { 'avg-rating': '5' } },
    },
    {
      id: 'S5-SEL-05', technique: 'BVA', title: 'Rating 6 is rejected (just above maximum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '6', comment: 'Better than perfect.' },
      expected: { status: 'error', text: 'Rating must be a whole number between 1 and 5' },
    },
    {
      id: 'S5-SEL-06', technique: 'BVA', title: 'Comment of 4 characters is rejected (just below minimum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '4', comment: 'Good' },
      expected: { status: 'error', text: 'Comment must be 5-200 characters' },
    },
    {
      id: 'S5-SEL-07', technique: 'BVA', title: 'Comment of 5 characters is accepted (minimum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '4', comment: 'Great' },
      expected: { status: 'success', text: 'Review added successfully' },
    },
    {
      id: 'S5-SEL-08', technique: 'BVA', title: 'Comment of 201 characters is rejected (just above maximum)',
      user: 'sara', action: 'postReview', data: { bookId: book(2), rating: '4', comment: 'c'.repeat(201) },
      expected: { status: 'error', text: 'Comment must be 5-200 characters' },
    },
    {
      id: 'S5-SEL-09', technique: 'EP', title: 'A second review on the same book is rejected',
      user: 'sara', action: 'postReview', data: { bookId: book(1), rating: '3', comment: 'Reading it again.' },
      expected: { status: 'error', text: 'You have already reviewed this book' },
    },
    {
      id: 'S5-SEL-10', technique: 'EP', title: 'Visitor who is not logged in cannot post a review',
      action: 'postReview', data: { bookId: book(2), rating: '4', comment: 'Anonymous opinion.' },
      expected: { status: 'error', text: 'Please log in first' },
    },
  ],
};
