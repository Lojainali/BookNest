import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-07: Requesting a code with an invalid email is rejected
 * Owner     : S6   Module: Password reset
 * Technique : EP
 * Expected  : error message "Please enter a valid email"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/forgot-email'), 'reset@booknest')
WebUI.click(findTestObject('PasswordReset/forgot-submit'))

// Expected result
BN.verifyMessage('error', 'Please enter a valid email')

WebUI.closeBrowser()
