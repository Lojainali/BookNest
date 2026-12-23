// S5 - Wishlist - Jest API tests using fetch() (cases are in wishlist.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./wishlist.cases');

runApiCases('S5 - Wishlist (API)', design.cases);
