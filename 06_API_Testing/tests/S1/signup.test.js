// S1 - Signup - Jest API tests using fetch() (cases are in signup.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./signup.cases');

runApiCases('S1 - Signup (API)', design.cases);
