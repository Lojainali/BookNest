import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-20: Name made only of spaces is rejected
 * Owner     : S1   Module: Signup
 * Technique : EP
 * Expected  : error message "Name must be 3-30 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('signup.html')
WebUI.setText(findTestObject('Signup/signup-name'), '   ')
WebUI.setText(findTestObject('Signup/signup-email'), 'spaces@booknest.test')
WebUI.setText(findTestObject('Signup/signup-password'), 'Space123')
WebUI.setText(findTestObject('Signup/signup-age'), '25')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyMessage('error', 'Name must be 3-30 characters')

WebUI.closeBrowser()
