// S5 - Reviews - Selenium WebDriver tests (cases are in reviews.cases.js)
const { openPage, type, click, describeCases } = require('../../helpers');
const design = require('./reviews.cases');

const steps = {
  // On the book page: fill in the review form and press "Post review"
  async postReview(driver, data) {
    await openPage(driver, `book.html?id=${data.bookId}`);
    await type(driver, 'review-rating', data.rating);
    await type(driver, 'review-comment', data.comment);
    await click(driver, 'review-submit');
  },
};

describeCases('S5 - Reviews (Selenium)', design.cases, steps);
module.exports = { steps };
