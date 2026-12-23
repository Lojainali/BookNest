import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-02: Wrong password of 19 characters (maximum - 1) is checked, 4 attempts left
 * Owner     : S1   Module: Login
 * Technique : BVA
 * Expected  : error message "Invalid email or password. 4 attempts left"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('login.html')
WebUI.setText(findTestObject('Login/login-email'), 'omar@booknest.test')
WebUI.setText(findTestObject('Login/login-password'), 'Omar2026Omar2026Oma')
WebUI.click(findTestObject('Login/login-submit'))

// Expected result
BN.verifyMessage('error', 'Invalid email or password. 4 attempts left')

WebUI.closeBrowser()
