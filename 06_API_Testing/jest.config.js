// Jest settings. One HTML report per student: "npm run test:S1" -> reports/S1/S1-api-report.html
const student = (process.argv.join(' ').match(/tests[\/](S\d)/) || [])[1] || 'all';

module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  testTimeout: 30000,
  maxWorkers: 1, // run one file at a time: every test resets the same database
  verbose: true,
  reporters: [
    'default',
    ['jest-html-reporter', {
      pageTitle: `BookNest API tests (Jest + fetch) - ${student}`,
      outputPath: `./reports/${student}/${student}-api-report.html`,
      includeFailureMsg: true,
      dateFormat: 'yyyy-mm-dd HH:MM:ss',
    }],
  ],
};
