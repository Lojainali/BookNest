// =====================================================================
// helpers.js - shared Selenium helpers used by every student's tests
//   * stable locators: ids and data-testid attributes only
//   * explicit waits only (driver.wait + until), no sleeps
// =====================================================================
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const addContext = require('mochawesome/addContext');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const WAIT = 10000; // max time (ms) for every explicit wait

// Seeded test accounts (same as README.txt)
const USERS = {
  sara: { email: 'sara@booknest.test', password: 'Sara1234' },
  omar: { email: 'omar@booknest.test', password: 'Omar2026Omar2026Omar' },
  admin: { email: 'admin@booknest.test', password: 'Admin1234' },
  notify: { email: 'notify@booknest.test', password: 'Notify123' },
  wish19: { email: 'wish19@booknest.test', password: 'Wish1234' },
  wish20: { email: 'wish20@booknest.test', password: 'Wish1234' },
  buyer499: { email: 'buyer499@booknest.test', password: 'Buyer1234' },
  buyer500: { email: 'buyer500@booknest.test', password: 'Buyer1234' },
  buyer501: { email: 'buyer501@booknest.test', password: 'Buyer1234' },
  late: { email: 'late@booknest.test', password: 'Late1234' },
};

// Seeded ids (see 00_BookNest_App/src/seed.js)
const book = (n) => `b${String(n).padStart(23, '0')}`;
const order = (n) => `c${String(n).padStart(23, '0')}`;

// ---------------- browser ----------------
// Uses Google Chrome. If Chrome is not installed, CHROME_BINARY (or Brave) is used instead.
function chromeBinary() {
  if (process.env.CHROME_BINARY) return process.env.CHROME_BINARY;
  const chromePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
  ];
  if (chromePaths.some((p) => fs.existsSync(p))) return null; // Selenium finds Chrome itself
  const bravePaths = [
    'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
    `${process.env.LOCALAPPDATA}\\BraveSoftware\\Brave-Browser\\Application\\brave.exe`,
  ];
  return bravePaths.find((p) => fs.existsSync(p)) || null;
}

async function buildDriver() {
  const options = new chrome.Options();
  const binary = chromeBinary();
  if (binary) options.setChromeBinaryPath(binary);
  if (process.env.HEADLESS === '1') options.addArguments('--headless=new');
  options.addArguments('--window-size=1280,900', '--disable-search-engine-choice-screen');
  const builder = new Builder().forBrowser('chrome').setChromeOptions(options);
  // Optional: a chromedriver.exe of your own (otherwise Selenium Manager downloads the right one)
  if (process.env.CHROMEDRIVER) builder.setChromeService(new chrome.ServiceBuilder(process.env.CHROMEDRIVER));
  return builder.build();
}

// ---------------- test data (API calls used only for preconditions) ----------------
async function resetData() {
  const res = await fetch(`${BASE_URL}/api/test/reset`, { method: 'POST' });
  if (!res.ok) throw new Error('Could not reset test data. Is BookNest running with ENABLE_TEST_ROUTES=true?');
}

async function apiLogin(userKey) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(USERS[userKey]),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Precondition failed: could not log in as ${userKey}: ${data.error}`);
  return data;
}

// Precondition "user is logged in": log in through the API and give the token to the browser
async function loginAs(driver, userKey) {
  const { token, user } = await apiLogin(userKey);
  await driver.get(`${BASE_URL}/login.html`);
  await driver.executeScript(
    (t, u) => { localStorage.setItem('token', t); localStorage.setItem('user', u); },
    token, JSON.stringify(user),
  );
  return token;
}

// Extra precondition through the API, e.g. put a book in the wishlist
async function apiCall(userKey, method, urlPath, body) {
  const { token } = await apiLogin(userKey);
  const res = await fetch(`${BASE_URL}/api${urlPath}`, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Precondition failed: ${method} ${urlPath} -> ${res.status}`);
}

async function clearBrowser(driver) {
  await driver.get(`${BASE_URL}/login.html`);
  await driver.executeScript('localStorage.clear(); sessionStorage.clear();');
}

// ---------------- page actions ----------------
// Opens a page and waits until its data is loaded (<body data-ready="true">)
async function openPage(driver, page) {
  await driver.get(`${BASE_URL}/${page}`);
  await driver.wait(until.elementLocated(By.css('body[data-ready="true"]')), WAIT, `${page} did not finish loading`);
}

async function waitVisible(driver, locator) {
  const element = await driver.wait(until.elementLocated(locator), WAIT);
  await driver.wait(until.elementIsVisible(element), WAIT);
  return element;
}

async function type(driver, id, text) {
  const input = await waitVisible(driver, By.id(id));
  await input.clear();
  if (text !== '') await input.sendKeys(text);
}

async function click(driver, locator) {
  const element = await waitVisible(driver, typeof locator === 'string' ? By.id(locator) : locator);
  await element.click();
}

async function choose(driver, selectId, value) {
  await waitVisible(driver, By.id(selectId));
  const option = await driver.wait(until.elementLocated(By.css(`#${selectId} option[value="${value}"]`)), WAIT);
  await option.click();
}

// A row/item of a list, e.g. row(driver, 'cart-row', bookId)
function rowLocator(testid, attr, value, inner = '') {
  return By.css(`[data-testid="${testid}"][data-${attr}="${value}"] ${inner}`.trim());
}

// ---------------- checks ----------------
// Waits until <div id="message"> shows a message, then returns { status, text }
async function readMessage(driver) {
  let message;
  await driver.wait(async () => {
    try {
      const box = await driver.findElement(By.id('message'));
      const status = await box.getAttribute('data-status');
      if (!status || !(await box.isDisplayed())) return false;
      message = { status, text: await box.getText() };
      return true;
    } catch (error) {
      return false; // the page is still changing
    }
  }, WAIT, 'No success/error message was shown');
  return message;
}

async function textOf(driver, id) {
  return (await waitVisible(driver, By.id(id))).getText();
}

// Checks the "expected" part of a test case
async function checkExpected(driver, expected) {
  if (expected.page) {
    await driver.wait(until.urlContains(expected.page), WAIT, `Did not go to ${expected.page}`);
  }
  if (expected.status) {
    const message = await readMessage(driver);
    assert.strictEqual(message.status, expected.status, `Message was: "${message.text}"`);
    assert.ok(message.text.includes(expected.text), `Expected "${expected.text}" but was "${message.text}"`);
  }
  for (const [id, text] of Object.entries(expected.texts || {})) {
    const element = await waitVisible(driver, By.id(id));
    await driver.wait(until.elementTextContains(element, text), WAIT, `#${id} should contain "${text}"`);
  }
  for (const [id, value] of Object.entries(expected.values || {})) {
    const element = await waitVisible(driver, By.id(id));
    await driver.wait(async () => (await element.getAttribute('value')) === value, WAIT, `#${id} should have value "${value}"`);
  }
  for (const [css, count] of Object.entries(expected.counts || {})) {
    await driver.wait(async () => (await driver.findElements(By.css(css))).length === count, WAIT, `${css} should appear ${count} time(s)`);
  }
}

// ---------------- evidence ----------------
async function saveScreenshot(driver, student, caseId) {
  const folder = path.join(__dirname, 'evidence', student);
  fs.mkdirSync(folder, { recursive: true });
  const file = path.join(folder, `${caseId}.png`);
  fs.writeFileSync(file, await driver.takeScreenshot(), 'base64');
  return file;
}

// ---------------- data-driven runner ----------------
// Turns a table of test cases into Mocha tests. Each case:
//   { id, technique, title, user, setup, action, data, expected }
function describeCases(title, cases, steps) {
  describe(title, function () {
    let driver;

    before(async () => { driver = await buildDriver(); });
    after(async () => { if (driver) await driver.quit(); });

    beforeEach(async () => {
      await resetData();          // every case starts from the same seeded data
      await clearBrowser(driver); // and logged out
    });

    afterEach(async function () {
      const caseId = this.currentTest.title.split(':')[0];
      const file = await saveScreenshot(driver, caseId.split('-')[0], caseId);
      addContext(this, { title: 'Screenshot', value: path.relative(path.join(__dirname, 'reports', 'x'), file).replace(/\\/g, '/') });
    });

    for (const testCase of cases) {
      it(`${testCase.id}: ${testCase.title} [${testCase.technique}]`, async () => {
        for (const step of testCase.setup || []) await apiCall(step.user, step.method, step.path, step.body);
        if (testCase.user) await loginAs(driver, testCase.user);
        const action = steps[testCase.action];
        if (!action) throw new Error(`Unknown action "${testCase.action}"`);
        await action(driver, testCase.data || {});
        await checkExpected(driver, testCase.expected);
      });
    }
  });
}

module.exports = {
  BASE_URL, WAIT, USERS, By, until, book, order,
  buildDriver, resetData, loginAs, apiCall, openPage, waitVisible, type, click, choose,
  rowLocator, readMessage, textOf, checkExpected, saveScreenshot, describeCases,
};
