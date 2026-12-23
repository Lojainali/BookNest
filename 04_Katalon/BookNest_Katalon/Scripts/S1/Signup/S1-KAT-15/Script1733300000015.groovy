import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-15: Decimal age is rejected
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
WebUI.setText(findTestObject('Signup/signup-name'), 'Decimal Age')
WebUI.setText(findTestObject('Signup/signup-email'), 'decimal@booknest.test')
WebUI.setText(findTestObject('Signup/signup-password'), 'Deci1234')
WebUI.setText(findTestObject('Signup/signup-age'), '25.5')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyMessage('error', 'Age must be a whole number between 18 and 99')

WebUI.closeBrowser()
