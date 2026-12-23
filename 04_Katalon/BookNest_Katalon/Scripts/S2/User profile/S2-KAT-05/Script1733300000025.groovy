import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-05: Phone with spaces inside is rejected
 * Owner     : S2   Module: User profile
 * Technique : EP
 * Expected  : error message "Phone must be 11 digits and start with 01"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('profile.html')
WebUI.setText(findTestObject('Profile/profile-name'), 'Sara Ahmed')
WebUI.setText(findTestObject('Profile/profile-phone'), '010 1234 5678')
WebUI.setText(findTestObject('Profile/profile-bio'), 'I love programming books.')
WebUI.click(findTestObject('Profile/profile-submit'))

// Expected result
BN.verifyMessage('error', 'Phone must be 11 digits and start with 01')

WebUI.closeBrowser()
