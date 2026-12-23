import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-14: Age written as text is rejected
 * Owner     : S1   Module: Signup
 * Technique : EP
 * Expected  : error message "Age must be a whole number between 18 and 99"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('signup.html')
WebUI.setText(findTestObject('Signup/signup-name'), 'Text Age')
WebUI.setText(findTestObject('Signup/signup-email'), 'textage@booknest.test')
WebUI.setText(findTestObject('Signup/signup-password'), 'Text1234')
WebUI.setText(findTestObject('Signup/signup-age'), 'twenty')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyMessage('error', 'Age must be a whole number between 18 and 99')

WebUI.closeBrowser()
