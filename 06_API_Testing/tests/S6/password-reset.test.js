// S6 - Password reset - Jest API tests using fetch() (cases are in password-reset.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./password-reset.cases');

runApiCases('S6 - Password reset (API)', design.cases);
