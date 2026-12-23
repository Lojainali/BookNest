import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-08: Correct password after 3 failed logins logs in
 * Owner     : S1   Module: Login
 * Technique : BVA
 * Expected  : goes to index.html; success message "Login successful"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: Account three@booknest.test already has 3 failed logins

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'three@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), 'Three1234')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyUrlContains('index.html')
BN.verifyMessage('success', 'Login successful')

WebUI.closeBrowser()
