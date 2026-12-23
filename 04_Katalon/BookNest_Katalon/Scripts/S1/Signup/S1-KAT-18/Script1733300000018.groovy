import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-18: Password of 21 characters is rejected (maximum + 1)
 * Owner     : S1   Module: Signup
 * Technique : BVA
 * Expected  : error message "Password must be 8-20 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('signup.html')
WebUI.setText(findTestObject('Signup/signup-name'), 'Too Long')
WebUI.setText(findTestObject('Signup/signup-email'), 'long21@booknest.test')
WebUI.setText(findTestObject('Signup/signup-password'), 'Abcdefghij12345678901')
WebUI.setText(findTestObject('Signup/signup-age'), '25')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyMessage('error', 'Password must be 8-20 characters')

WebUI.closeBrowser()
