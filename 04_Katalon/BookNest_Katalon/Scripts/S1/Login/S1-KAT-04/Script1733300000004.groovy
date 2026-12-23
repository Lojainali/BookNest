import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-04: Locked account cannot log in even with the right password
 * Owner     : S1   Module: Login
 * Technique : EP
 * Expected  : error message "Account locked after 5 failed attempts"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: Account locked@booknest.test already has 5 failed logins

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'locked@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), 'Locked123')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyMessage('error', 'Account locked after 5 failed attempts')

WebUI.closeBrowser()
