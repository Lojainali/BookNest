import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-17: Password of 20 characters is accepted (maximum)
 * Owner     : S1   Module: Signup
 * Technique : BVA
 * Expected  : goes to login.html; success message "Account created successfully"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('signup.html')
WebUI.setText(findTestObject('Signup/signup-name'), 'Long Pass')
WebUI.setText(findTestObject('Signup/signup-email'), 'long20@booknest.test')
WebUI.setText(findTestObject('Signup/signup-password'), 'Abcdefghij1234567890')
WebUI.setText(findTestObject('Signup/signup-age'), '25')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyUrlContains('login.html')
BN.verifyMessage('success', 'Account created successfully')

WebUI.closeBrowser()
