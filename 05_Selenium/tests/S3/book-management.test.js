// S3 - Book management (admin) - Selenium WebDriver tests (cases are in book-management.cases.js)
const {
  openPage, type, click, choose, rowLocator, describeCases,
} = require('../../helpers');
const design = require('./book-management.cases');

async function fillBookForm(driver, data) {
  await type(driver, 'admin-title', data.title);
  await type(driver, 'admin-author', data.author);
  await choose(driver, 'admin-category', data.category);
  await type(driver, 'admin-price', data.price);
  await type(driver, 'admin-stock', data.stock);
  await type(driver, 'admin-description', data.description || '');
}

const steps = {
  // Fill in "Add a new book" and press "Add book"
  async addBook(driver, data) {
    await openPage(driver, 'admin.html');
    await fillBookForm(driver, data);
    await click(driver, 'admin-submit');
  },
  // Press "Edit" on a row, change the price, press "Save changes"
  async editPrice(driver, data) {
    await openPage(driver, 'admin.html');
    await click(driver, rowLocator('admin-book-row', 'book-id', data.bookId, '.admin-edit'));
    await type(driver, 'admin-price', data.price);
    await click(driver, 'admin-submit');
  },
  // Press "Delete" on a row
  async deleteBook(driver, data) {
    await openPage(driver, 'admin.html');
    await click(driver, rowLocator('admin-book-row', 'book-id', data.bookId, '.admin-delete'));
  },
};

describeCases('S3 - Book management (Selenium)', design.cases, steps);
module.exports = { steps };
