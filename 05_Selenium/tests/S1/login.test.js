// S1 - Login - Selenium WebDriver tests (cases are in login.cases.js)
const { openPage, type, click, describeCases } = require('../../helpers');
const design = require('./login.cases');

const steps = {
  // Fill in the login form and press "Log in"
  async login(driver, data) {
    await openPage(driver, 'login.html');
    await type(driver, 'login-email', data.email);
    await type(driver, 'login-password', data.password);
    await click(driver, 'login-submit');
  },
};

describeCases('S1 - Login (Selenium)', design.cases, steps);
module.exports = { steps };
