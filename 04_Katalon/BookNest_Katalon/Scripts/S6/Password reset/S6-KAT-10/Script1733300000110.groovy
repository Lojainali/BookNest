import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-10: New password with numbers only is rejected
 * Owner     : S6   Module: Password reset
 * Technique : EP
 * Expected  : error message "Password must contain letters and numbers"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('PasswordReset/reset-code'), '246810')
WebUI.setText(findTestObject('PasswordReset/reset-password'), '12345678')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), '12345678')
WebUI.click(findTestObject('PasswordReset/reset-submit'))

// Expected result
BN.verifyMessage('error', 'Password must contain letters and numbers')

WebUI.closeBrowser()
