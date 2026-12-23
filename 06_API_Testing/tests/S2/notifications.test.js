// S2 - Notifications - Jest API tests using fetch() (cases are in notifications.cases.js)
const { runApiCases } = require('../../api-helpers');
const design = require('./notifications.cases');

runApiCases('S2 - Notifications (API)', design.cases);
