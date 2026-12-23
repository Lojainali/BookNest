// S4 - Checkout - Selenium WebDriver tests (cases are in checkout.cases.js)
const {
  openPage, type, click, choose, describeCases,
} = require('../../helpers');
const design = require('./checkout.cases');

const steps = {
  // Fill in the delivery form and press "Place order"
  async checkout(driver, data) {
    await openPage(driver, 'checkout.html');
    await type(driver, 'checkout-address', data.address);
    await choose(driver, 'checkout-city', data.city);
    await type(driver, 'checkout-phone', data.phone);
    await click(driver, 'checkout-submit');
  },
};

describeCases('S4 - Checkout (Selenium)', design.cases, steps);
module.exports = { steps };
