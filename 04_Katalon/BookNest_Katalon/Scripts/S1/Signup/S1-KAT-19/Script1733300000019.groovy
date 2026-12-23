import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-19: Email without a domain ending (".com") is rejected
 * Owner     : S1   Module: Signup
 * Technique : EP
 * Expected  : error message "Please enter a valid email"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('signup.html')
WebUI.setText(findTestObject('Signup/signup-name'), 'Mona Site')
WebUI.setText(findTestObject('Signup/signup-email'), 'mona@site')
WebUI.setText(findTestObject('Signup/signup-password'), 'Mona1234')
WebUI.setText(findTestObject('Signup/signup-age'), '25')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyMessage('error', 'Please enter a valid email')

WebUI.closeBrowser()
