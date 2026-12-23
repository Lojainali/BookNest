import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-03: New password of 21 characters is rejected (maximum + 1)
 * Owner     : S6   Module: Password reset
 * Technique : BVA
 * Expected  : error message "Password must be 8-20 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('PasswordReset/reset-code'), '246810')
WebUI.setText(findTestObject('PasswordReset/reset-password'), 'Newpassword1234567890')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), 'Newpassword1234567890')
WebUI.click(findTestObject('PasswordReset/reset-submit'))

// Expected result
BN.verifyMessage('error', 'Password must be 8-20 characters')

WebUI.closeBrowser()
