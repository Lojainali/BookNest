// S3 - Book management (admin) - Jest API tests using fetch() (cases are in book-management.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./book-management.cases');

runApiCases('S3 - Book management (admin) (API)', design.cases);
