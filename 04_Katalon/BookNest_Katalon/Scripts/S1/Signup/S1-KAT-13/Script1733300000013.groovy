import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-13: Age 99 (maximum) is accepted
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
WebUI.setText(findTestObject('Signup/signup-name'), 'Fatma Ali')
WebUI.setText(findTestObject('Signup/signup-email'), 'fatma99@booknest.test')
WebUI.setText(findTestObject('Signup/signup-password'), 'Fatma123')
WebUI.setText(findTestObject('Signup/signup-age'), '99')
WebUI.click(findTestObject('Signup/signup-submit'))

// Expected result
BN.verifyUrlContains('login.html')
BN.verifyMessage('success', 'Account created successfully')

WebUI.closeBrowser()
