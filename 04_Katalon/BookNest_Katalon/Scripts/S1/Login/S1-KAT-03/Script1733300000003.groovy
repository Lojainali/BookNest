import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-03: Email typed in capital letters still logs in
 * Owner     : S1   Module: Login
 * Technique : EP
 * Expected  : goes to index.html; success message "Login successful"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'SARA@BOOKNEST.TEST')
WebUI.setText(findTestObject('Login/login-password'), 'Sara1234')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyUrlContains('index.html')
BN.verifyMessage('success', 'Login successful')

WebUI.closeBrowser()
