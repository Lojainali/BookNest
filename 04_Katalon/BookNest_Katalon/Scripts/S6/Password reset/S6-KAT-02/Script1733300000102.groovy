import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-02: New password of 20 characters (maximum) is accepted
 * Owner     : S6   Module: Password reset
 * Technique : BVA
 * Expected  : goes to login.html; success message "Password has been reset"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('PasswordReset/reset-code'), '246810')
WebUI.setText(findTestObject('PasswordReset/reset-password'), 'Newpassword123456789')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), 'Newpassword123456789')
WebUI.click(findTestObject('PasswordReset/reset-submit'))

// Expected result
BN.verifyUrlContains('login.html')
BN.verifyMessage('success', 'Password has been reset')

WebUI.closeBrowser()
