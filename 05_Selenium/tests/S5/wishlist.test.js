// S5 - Wishlist - Selenium WebDriver tests (cases are in wishlist.cases.js)
const {
  openPage, click, rowLocator, describeCases,
} = require('../../helpers');
const design = require('./wishlist.cases');

const steps = {
  // On the book page: press "Add to wishlist"
  async addToWishlist(driver, data) {
    await openPage(driver, `book.html?id=${data.bookId}`);
    await click(driver, 'add-to-wishlist');
  },
  async openWishlist(driver) {
    await openPage(driver, 'wishlist.html');
  },
  // On the wishlist page: press "Remove" on one book
  async removeFromWishlist(driver, data) {
    await openPage(driver, 'wishlist.html');
    await click(driver, rowLocator('wishlist-item', 'book-id', data.bookId, '.wishlist-remove'));
  },
  // On the wishlist page: press "Move to cart" on one book
  async moveToCart(driver, data) {
    await openPage(driver, 'wishlist.html');
    await click(driver, rowLocator('wishlist-item', 'book-id', data.bookId, '.wishlist-move'));
  },
};

describeCases('S5 - Wishlist (Selenium)', design.cases, steps);
module.exports = { steps };
