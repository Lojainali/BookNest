// S2 - Notifications - Selenium WebDriver tests (cases are in notifications.cases.js)
const { By, openPage, type, click, describeCases } = require('../../helpers');
const design = require('./notifications.cases');

const FIRST = '[data-testid="notification"]:first-of-type';

const steps = {
  async open(driver) {
    await openPage(driver, 'notifications.html');
  },
  // Type a limit and press "Show"
  async setLimit(driver, data) {
    await openPage(driver, 'notifications.html');
    await type(driver, 'notif-limit', data.limit);
    await click(driver, 'notif-load');
  },
  // Press "Mark as read" on the first unread notification
  async markFirstRead(driver) {
    await openPage(driver, 'notifications.html');
    await click(driver, By.css('.notification.unread .notif-read'));
  },
  async markAllRead(driver) {
    await openPage(driver, 'notifications.html');
    await click(driver, 'notif-read-all');
  },
  // Press "Delete" on the first notification in the list
  async deleteFirst(driver) {
    await openPage(driver, 'notifications.html');
    await click(driver, By.css(`${FIRST} .notif-delete`));
  },
  async openHome(driver) {
    await openPage(driver, 'index.html');
  },
};

describeCases('S2 - Notifications (Selenium)', design.cases, steps);
module.exports = { steps };
