import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-09: Password reset unlocks a locked account
 * Owner     : S6   Module: Password reset
 * Technique : EP
 * Expected  : goes to index.html; success message "Login successful"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: Account locked@booknest.test is locked (5 failed logins)

// Steps
BN.openPage('forgot.html')
WebUI.setText(findTestObject('PasswordReset/forgot-email'), 'locked@booknest.test')
WebUI.click(findTestObject('PasswordReset/forgot-submit'))
BN.waitForMessage()
WebUI.setText(findTestObject('PasswordReset/reset-email'), 'locked@booknest.test')
BN.copyDemoCode()
WebUI.setText(findTestObject('PasswordReset/reset-password'), 'Unlock123')
WebUI.setText(findTestObject('PasswordReset/reset-confirm'), 'Unlock123')
WebUI.click(findTestObject('PasswordReset/reset-submit'))
BN.verifyUrlContains('login.html')
BN.waitForMessage()
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'locked@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), 'Unlock123')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyUrlContains('index.html')
BN.verifyMessage('success', 'Login successful')

WebUI.closeBrowser()
