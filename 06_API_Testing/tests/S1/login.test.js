// S1 - Login - Jest API tests using fetch() (cases are in login.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./login.cases');

runApiCases('S1 - Login (API)', design.cases);
