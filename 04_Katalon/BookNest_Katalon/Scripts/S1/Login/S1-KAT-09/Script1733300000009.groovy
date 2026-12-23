import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-09: SQL-injection text in the email field is rejected
 * Owner     : S1   Module: Login
 * Technique : EP
 * Expected  : error message "Please enter a valid email"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), '\' OR 1=1 --')
WebUI.setText(findTestObject('Login/login-password'), 'Anything1')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyMessage('error', 'Please enter a valid email')

WebUI.closeBrowser()
