import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-06: Name of 3 characters (minimum) is accepted
 * Owner     : S2   Module: User profile
 * Technique : BVA
 * Expected  : success message "Profile updated successfully"; #nav-user shows "Hi, Sam"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('profile.html')
WebUI.setText(findTestObject('Profile/profile-name'), 'Sam')
WebUI.setText(findTestObject('Profile/profile-phone'), '01012345678')
WebUI.setText(findTestObject('Profile/profile-bio'), 'I love programming books.')
WebUI.click(findTestObject('Profile/profile-submit'))

// Expected result
BN.verifyMessage('success', 'Profile updated successfully')
BN.verifyTextContains(findTestObject('Common/nav-user'), 'Hi, Sam')

WebUI.closeBrowser()
