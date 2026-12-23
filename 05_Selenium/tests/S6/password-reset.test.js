// S6 - Password reset - Selenium WebDriver tests (cases are in password-reset.cases.js)
const {
  By, openPage, type, click, waitVisible, readMessage, describeCases,
} = require('../../helpers');
const design = require('./password-reset.cases');

const steps = {
  // Step 1 only: ask for a reset code
  async requestCode(driver, data) {
    await openPage(driver, 'forgot.html');
    await type(driver, 'forgot-email', data.email);
    await click(driver, 'forgot-submit');
  },
  // Step 2 only: use a known code
  async reset(driver, data) {
    await openPage(driver, 'forgot.html');
    await fillResetForm(driver, data.email, data.code, data);
  },
  // Step 1 + step 2: read the demo code shown on the page and use it
  async requestAndReset(driver, data) {
    await steps.requestCode(driver, data);
    await readMessage(driver);
    const demo = await waitVisible(driver, By.id('demo-code'));
    const code = await demo.getAttribute('data-code');
    await fillResetForm(driver, data.email, code, data);
  },
};

async function fillResetForm(driver, email, code, data) {
  await type(driver, 'reset-email', email);
  await type(driver, 'reset-code', code);
  await type(driver, 'reset-password', data.newPassword);
  await type(driver, 'reset-confirm', data.confirm);
  await click(driver, 'reset-submit');
}

describeCases('S6 - Password reset (Selenium)', design.cases, steps);
module.exports = { steps };
