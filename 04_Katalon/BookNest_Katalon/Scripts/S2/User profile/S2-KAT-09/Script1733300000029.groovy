import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-09: Empty name is rejected
 * Owner     : S2   Module: User profile
 * Technique : EP
 * Expected  : error message "Name must be 3-30 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('profile.html')
WebUI.setText(findTestObject('Profile/profile-name'), '')
WebUI.setText(findTestObject('Profile/profile-phone'), '01012345678')
WebUI.setText(findTestObject('Profile/profile-bio'), 'I love programming books.')
WebUI.click(findTestObject('Profile/profile-submit'))

// Expected result
BN.verifyMessage('error', 'Name must be 3-30 characters')

WebUI.closeBrowser()
