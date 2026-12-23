// S5 - Module: Reviews - API test design (GET/POST /api/books/:id/reviews, PUT/DELETE /api/reviews/:id)
const { book, review } = require('../../api-helpers');

module.exports = {
  student: 'S5',
  module: 'Reviews',
  cases: [
    {
      id: 'S5-API-01', technique: 'EP', title: 'GET reviews of a book returns the count and average rating',
      method: 'GET', path: `/api/books/${book(1)}/reviews`,
      expected: { status: 200, json: { count: 2, average: 4.5 } },
    },
    {
      id: 'S5-API-02', technique: 'EP', negative: true, title: 'GET reviews of a book that does not exist returns 404',
      method: 'GET', path: `/api/books/${book(99)}/reviews`,
      expected: { status: 404, json: { error: 'Book not found' } },
    },
    {
      id: 'S5-API-03', technique: 'EP', title: 'POST a valid review returns 201',
      method: 'POST', path: `/api/books/${book(2)}/reviews`, user: 'sara', body: { rating: 5, comment: 'Loved it a lot.' },
      expected: { status: 201, json: { message: 'Review added successfully', 'review.rating': 5 } },
    },
    {
      id: 'S5-API-04', technique: 'EP', negative: true, title: 'POST a review without a token returns 401',
      method: 'POST', path: `/api/books/${book(2)}/reviews`, body: { rating: 5, comment: 'Loved it a lot.' },
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S5-API-05', technique: 'EP', negative: true, title: 'POST a negative rating returns 400',
      method: 'POST', path: `/api/books/${book(2)}/reviews`, user: 'sara', body: { rating: -1, comment: 'Negative stars.' },
      expected: { status: 400, json: { error: 'Rating must be a whole number between 1 and 5' } },
    },
    {
      id: 'S5-API-06', technique: 'EP', negative: true, title: 'POST a review without a comment returns 400',
      method: 'POST', path: `/api/books/${book(2)}/reviews`, user: 'sara', body: { rating: 3 },
      expected: { status: 400, json: { error: 'Comment must be 5-200 characters' } },
    },
    {
      id: 'S5-API-07', technique: 'EP', negative: true, title: 'POST a second review on the same book returns 409',
      method: 'POST', path: `/api/books/${book(3)}/reviews`, user: 'omar', body: { rating: 4, comment: 'One more time.' },
      expected: { status: 409, json: { error: 'You have already reviewed this book' } },
    },
    {
      id: 'S5-API-08', technique: 'EP', title: 'PUT my own review returns 200',
      method: 'PUT', path: `/api/reviews/${review(1)}`, user: 'sara', body: { rating: 4, comment: 'Still great on a second read.' },
      expected: { status: 200, json: { message: 'Review updated successfully', 'review.rating': 4 } },
    },
    {
      id: 'S5-API-09', technique: 'EP', negative: true, title: 'PUT another user\'s review returns 403',
      method: 'PUT', path: `/api/reviews/${review(2)}`, user: 'sara', body: { rating: 1, comment: 'Changing his review.' },
      expected: { status: 403, json: { error: 'You can only change your own review' } },
    },
    {
      id: 'S5-API-10', technique: 'EP', title: 'DELETE my own review returns 200',
      method: 'DELETE', path: `/api/reviews/${review(1)}`, user: 'sara',
      expected: { status: 200, json: { message: 'Review deleted successfully' } },
    },
  ],
};
