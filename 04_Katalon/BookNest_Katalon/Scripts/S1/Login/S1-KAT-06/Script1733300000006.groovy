import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-06: Email with no domain after "@" is rejected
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
WebUI.setText(findTestObject('Login/login-email'), 'sara@')
WebUI.setText(findTestObject('Login/login-password'), 'Sara1234')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyMessage('error', 'Please enter a valid email')

WebUI.closeBrowser()
