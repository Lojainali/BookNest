import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-05: Reset code containing a letter is rejected
 * Owner     : S6   Module: Password reset
 * Technique : EP
 * Expected  : error message "Reset code must be exactly 6 digits"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('PasswordReset/reset-code'), '24681a')
WebUI.setText(findTestObject('PasswordReset/reset-password'), 'Fresh1234')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), 'Fresh1234')
WebUI.click(findTestObject('PasswordReset/reset-submit'))

// Expected result
BN.verifyMessage('error', 'Reset code must be exactly 6 digits')

WebUI.closeBrowser()
