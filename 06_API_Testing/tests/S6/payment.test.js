// S6 - Payment - Jest API tests using fetch() (cases are in payment.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./payment.cases');

runApiCases('S6 - Payment (API)', design.cases);
