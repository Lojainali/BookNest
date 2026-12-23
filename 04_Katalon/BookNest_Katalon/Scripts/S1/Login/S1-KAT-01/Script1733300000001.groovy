import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-01: Login with a 9-character password (minimum + 1)
 * Owner     : S1   Module: Login
 * Technique : BVA
 * Expected  : goes to index.html; success message "Login successful"; #nav-user shows "Hi, Admin User"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'admin@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), 'Admin1234')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyUrlContains('index.html')
BN.verifyMessage('success', 'Login successful')
BN.verifyTextContains(findTestObject('Common/nav-user'), 'Hi, Admin User')

WebUI.closeBrowser()
