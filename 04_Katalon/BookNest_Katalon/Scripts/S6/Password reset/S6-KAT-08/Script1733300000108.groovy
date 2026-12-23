import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-08: After a reset the user can log in with the new password
 * Owner     : S6   Module: Password reset
 * Technique : EP
 * Expected  : goes to index.html; success message "Login successful"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('PasswordReset/reset-code'), '246810')
WebUI.setText(findTestObject('PasswordReset/reset-password'), 'Fresh5678')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), 'Fresh5678')
WebUI.click(findTestObject('PasswordReset/reset-submit'))
BN.verifyUrlContains('login.html')
BN.waitForMessage()
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'reset@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), 'Fresh5678')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyUrlContains('index.html')
BN.verifyMessage('success', 'Login successful')

WebUI.closeBrowser()
