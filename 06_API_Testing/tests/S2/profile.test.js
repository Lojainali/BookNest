// S2 - User profile - Jest API tests using fetch() (cases are in profile.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./profile.cases');

runApiCases('S2 - User profile (API)', design.cases);
