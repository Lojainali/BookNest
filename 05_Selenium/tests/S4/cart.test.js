// S4 - Cart - Selenium WebDriver tests (cases are in cart.cases.js)
const {
  openPage, type, click, rowLocator, waitVisible, describeCases,
} = require('../../helpers');
const design = require('./cart.cases');

const steps = {
  // On the book page: type a quantity and press "Add to cart"
  async addToCart(driver, data) {
    await openPage(driver, `book.html?id=${data.bookId}`);
    await type(driver, 'cart-qty', data.quantity);
    await click(driver, 'add-to-cart');
  },
  // On the cart page: change the quantity of one row and press "Update"
  async updateQuantity(driver, data) {
    await openPage(driver, 'cart.html');
    const input = await waitVisible(driver, rowLocator('cart-row', 'book-id', data.bookId, '.cart-qty'));
    await input.clear();
    await input.sendKeys(data.quantity);
    await click(driver, rowLocator('cart-row', 'book-id', data.bookId, '.cart-update'));
  },
  // On the cart page: press "Remove" on one row
  async removeItem(driver, data) {
    await openPage(driver, 'cart.html');
    await click(driver, rowLocator('cart-row', 'book-id', data.bookId, '.cart-remove'));
  },
};

describeCases('S4 - Cart (Selenium)', design.cases, steps);
module.exports = { steps };
