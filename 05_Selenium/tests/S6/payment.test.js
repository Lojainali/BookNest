// S6 - Payment - Selenium WebDriver tests (cases are in payment.cases.js)
const { openPage, type, click, describeCases } = require('../../helpers');
const design = require('./payment.cases');

const steps = {
  // Open the payment page of an order, fill in the card and press "Pay now"
  async pay(driver, data) {
    await openPage(driver, `pay.html?order=${data.orderId}`);
    await type(driver, 'pay-name', data.name);
    await type(driver, 'pay-card', data.card);
    await type(driver, 'pay-month', data.month);
    await type(driver, 'pay-year', data.year);
    await type(driver, 'pay-cvv', data.cvv);
    await click(driver, 'pay-submit');
  },
};

describeCases('S6 - Payment (Selenium)', design.cases, steps);
module.exports = { steps };
