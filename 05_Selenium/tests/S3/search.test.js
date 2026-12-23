// S3 - Search books - Selenium WebDriver tests (cases are in search.cases.js)
const {
  openPage, type, click, choose, describeCases,
} = require('../../helpers');
const design = require('./search.cases');

const steps = {
  // Fill in the search form and press "Search"
  async search(driver, data) {
    await openPage(driver, 'index.html');
    await type(driver, 'search-text', data.text);
    if (data.category) await choose(driver, 'search-category', data.category);
    await type(driver, 'search-min', data.min || '');
    await type(driver, 'search-max', data.max || '');
    await click(driver, 'search-submit');
  },
};

describeCases('S3 - Search books (Selenium)', design.cases, steps);
module.exports = { steps };
