// S2 - User profile - Selenium WebDriver tests (cases are in profile.cases.js)
const { BASE_URL, openPage, type, click, describeCases } = require('../../helpers');
const design = require('./profile.cases');

const steps = {
  // Just open the profile page
  async open(driver) {
    await openPage(driver, 'profile.html');
  },
  // Change the form and press "Save changes"
  async update(driver, data) {
    await openPage(driver, 'profile.html');
    await type(driver, 'profile-name', data.name);
    await type(driver, 'profile-phone', data.phone);
    await type(driver, 'profile-bio', data.bio);
    await click(driver, 'profile-submit');
  },
  // Press "Remove bio"
  async removeBio(driver) {
    await openPage(driver, 'profile.html');
    await click(driver, 'profile-remove-bio');
  },
  // Open the page without logging in
  async openLoggedOut(driver) {
    await driver.get(`${BASE_URL}/profile.html`);
  },
};

describeCases('S2 - User profile (Selenium)', design.cases, steps);
module.exports = { steps };
