// Bonus - XSS check in the browser: a review containing HTML/JavaScript must be shown as text
// and must NOT run. Needs BookNest running and the Selenium project installed.
// Run from 05_Selenium:  node ../07_Bonus/security/xss-check.js
const path = require('path');
const assert = require('assert');
const fs = require('fs');
const H = require(path.join(__dirname, '..', '..', '05_Selenium', 'helpers'));

const PAYLOAD = '<img src=x onerror="document.body.dataset.hacked=\'yes\'">';

(async () => {
  const driver = await H.buildDriver();
  try {
    await H.resetData();
    await H.loginAs(driver, 'sara');
    await H.openPage(driver, `book.html?id=${H.book(2)}`);
    await H.type(driver, 'review-rating', '3');
    await H.type(driver, 'review-comment', PAYLOAD);
    await H.click(driver, 'review-submit');
    await H.readMessage(driver);

    await H.openPage(driver, `book.html?id=${H.book(2)}`); // load the page again with the stored review
    const comment = await H.waitVisible(driver, H.By.css('[data-testid="review"] .review-comment'));
    assert.strictEqual(await comment.getText(), PAYLOAD, 'the payload must be shown as plain text');
    const hacked = await driver.executeScript('return document.body.dataset.hacked || null');
    assert.strictEqual(hacked, null, 'the onerror JavaScript must not run');
    const injectedImages = await driver.findElements(H.By.css('[data-testid="review"] img'));
    assert.strictEqual(injectedImages.length, 0, 'no <img> element may be created');

    fs.mkdirSync(path.join(__dirname, 'evidence'), { recursive: true });
    fs.writeFileSync(path.join(__dirname, 'evidence', 'SEC-XSS.png'), await driver.takeScreenshot(), 'base64');
    console.log('SEC-XSS  PASS  XSS payload shown as text, script did not run (screenshot: evidence/SEC-XSS.png)');
  } catch (error) {
    console.log(`SEC-XSS  FAIL  ${error.message}`);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
