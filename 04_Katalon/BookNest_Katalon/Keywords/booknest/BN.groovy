package booknest

import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.annotation.Keyword
import com.kms.katalon.core.model.FailureHandling
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.util.KeywordUtil
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI


/**
 * Keywords shared by every BookNest test case.
 * All waits are explicit: they check again every 250 ms for up to 10 seconds.
 */
class BN {
	static final int WAIT = 10

	/** Address of BookNest: environment variable BOOKNEST_URL, otherwise http://localhost:3000 */
	static String baseUrl() {
		return System.getenv('BOOKNEST_URL') ?: 'http://localhost:3000'
	}

	/** Full address of a page, e.g. url('login.html') */
	static String url(String page) {
		return baseUrl() + '/' + page
	}

	/** Precondition: put the seeded test data back (POST /api/test/reset) */
	@Keyword
	static void resetData() {
		HttpURLConnection connection = (HttpURLConnection) new URL(baseUrl() + '/api/test/reset').openConnection()
		connection.setRequestMethod('POST')
		int status = connection.getResponseCode()
		if (status != 200) {
			KeywordUtil.markFailedAndStop('Could not reset the test data. Is BookNest running with ENABLE_TEST_ROUTES=true? Status: ' + status)
		}
	}

	/** Opens a page and waits until its data is loaded (body data-ready="true") */
	@Keyword
	static void openPage(String page) {
		WebUI.navigateToUrl(url(page))
		WebUI.waitForElementPresent(findTestObject('Common/page-ready'), WAIT)
	}

	/** Precondition: log in through the login page */
	@Keyword
	static void loginAs(String email, String password) {
		openPage('login.html')
		WebUI.setText(findTestObject('Login/login-email'), email)
		WebUI.setText(findTestObject('Login/login-password'), password)
		WebUI.click(findTestObject('Login/login-submit'))
		WebUI.waitForElementPresent(findTestObject('Common/nav-logout'), WAIT)
	}

	/** Waits until the page shows a success or error message */
	@Keyword
	static void waitForMessage() {
		WebUI.waitForElementPresent(findTestObject('Common/message-shown'), WAIT)
	}

	/** Checks the success/error message of the page (status = 'success' or 'error').
	 *  The element is looked up again on every try, because after a redirect the old one is gone. */
	@Keyword
	static void verifyMessage(String status, String text) {
		String actualStatus = ''
		String actual = ''
		long end = System.currentTimeMillis() + WAIT * 1000
		while (System.currentTimeMillis() < end) {
			try {
				actualStatus = WebUI.getAttribute(findTestObject('Common/message'), 'data-status', FailureHandling.OPTIONAL) ?: ''
				actual = WebUI.getText(findTestObject('Common/message'), FailureHandling.OPTIONAL) ?: ''
				if (actualStatus == status && actual.contains(text)) {
					KeywordUtil.markPassed('Message is correct: ' + actual)
					return
				}
			} catch (Exception pageIsChanging) {
			}
			Thread.sleep(250)
		}
		KeywordUtil.markFailed('Expected a ' + status + ' message containing "' + text + '" but the page showed (' + actualStatus + ') "' + actual + '"')
	}

	/** Waits until the text of an element contains the expected text */
	@Keyword
	static void verifyTextContains(TestObject element, String text) {
		String actual = ''
		long end = System.currentTimeMillis() + WAIT * 1000
		while (System.currentTimeMillis() < end) {
			actual = WebUI.getText(element, FailureHandling.OPTIONAL) ?: ''
			if (actual.contains(text)) {
				KeywordUtil.markPassed('Text is correct: ' + actual)
				return
			}
			Thread.sleep(250)
		}
		KeywordUtil.markFailed('Expected "' + text + '" but the element showed "' + actual + '"')
	}

	/** Waits until the browser address contains the expected page name */
	@Keyword
	static void verifyUrlContains(String part) {
		long end = System.currentTimeMillis() + WAIT * 1000
		while (System.currentTimeMillis() < end) {
			if (WebUI.getUrl().contains(part)) {
				KeywordUtil.markPassed('Page is correct: ' + WebUI.getUrl())
				return
			}
			Thread.sleep(250)
		}
		KeywordUtil.markFailed('Expected the address to contain "' + part + '" but it was ' + WebUI.getUrl())
	}

	/** Waits until exactly "expected" elements match the CSS selector */
	@Keyword
	static void verifyCount(String css, int expected) {
		TestObject elements = new TestObject(css).addProperty('css', ConditionType.EQUALS, css)
		int actual = -1
		long end = System.currentTimeMillis() + WAIT * 1000
		while (System.currentTimeMillis() < end) {
			actual = WebUI.findWebElements(elements, 1).size()
			if (actual == expected) {
				KeywordUtil.markPassed(css + ' found ' + actual + ' time(s)')
				return
			}
			Thread.sleep(250)
		}
		KeywordUtil.markFailed('Expected ' + expected + ' x ' + css + ' but found ' + actual)
	}

	/** Copies the demo reset code shown on the page into the "Reset code" field */
	@Keyword
	static void copyDemoCode() {
		WebUI.waitForElementVisible(findTestObject('PasswordReset/demo-code'), WAIT)
		String code = WebUI.getAttribute(findTestObject('PasswordReset/demo-code'), 'data-code')
		WebUI.setText(findTestObject('PasswordReset/reset-code'), code)
	}

	/** This year + plus, e.g. year(2) = 2028 in 2026 (card expiry tests) */
	static String year(int plus) {
		return String.valueOf(Calendar.getInstance().get(Calendar.YEAR) + plus)
	}

	/** Current month 1-12 (card expiry tests) */
	static String thisMonth() {
		return String.valueOf(Calendar.getInstance().get(Calendar.MONTH) + 1)
	}
}
