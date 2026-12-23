// S1 - Signup - Selenium WebDriver tests (cases are in signup.cases.js)
const { openPage, type, click, describeCases } = require('../../helpers');
const design = require('./signup.cases');

const steps = {
  // Fill in the signup form and press "Sign up"
  async signup(driver, data) {
    await openPage(driver, 'signup.html');
    await type(driver, 'signup-name', data.name);
    await type(driver, 'signup-email', data.email);
    await type(driver, 'signup-password', data.password);
    await type(driver, 'signup-age', data.age);
    await click(driver, 'signup-submit');
  },
};

describeCases('S1 - Signup (Selenium)', design.cases, steps);
module.exports = { steps };
