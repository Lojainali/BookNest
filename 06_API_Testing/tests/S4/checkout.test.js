// S4 - Checkout - Jest API tests using fetch() (cases are in checkout.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./checkout.cases');

runApiCases('S4 - Checkout (API)', design.cases);
