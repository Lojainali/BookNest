// S5 - Reviews - Jest API tests using fetch() (cases are in reviews.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./reviews.cases');

runApiCases('S5 - Reviews (API)', design.cases);
