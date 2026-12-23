// S3 - Search books - Jest API tests using fetch() (cases are in search.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./search.cases');

runApiCases('S3 - Search books (API)', design.cases);
