import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-04: New password equal to the old password is rejected
 * Owner     : S6   Module: Password reset
 * Technique : EP
 * Expected  : error message "New password must be different from the old password"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('PasswordReset/reset-code'), '246810')
WebUI.setText(findTestObject('PasswordReset/reset-password'), 'Reset1234')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), 'Reset1234')
WebUI.click(findTestObject('PasswordReset/reset-submit'))

// Expected result
BN.verifyMessage('error', 'New password must be different from the old password')

WebUI.closeBrowser()
