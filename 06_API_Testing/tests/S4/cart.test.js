// S4 - Cart - Jest API tests using fetch() (cases are in cart.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./cart.cases');

runApiCases('S4 - Cart (API)', design.cases);
