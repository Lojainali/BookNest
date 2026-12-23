import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-07: Empty password (length 0) is rejected
 * Owner     : S1   Module: Login
 * Technique : BVA
 * Expected  : error message "Password must be 8-20 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'sara@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), '')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyMessage('error', 'Password must be 8-20 characters')

WebUI.closeBrowser()
