import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-10: Bio counter updates while typing (25 characters)
 * Owner     : S2   Module: User profile
 * Technique : EP
 * Expected  : #bio-counter shows "25/150"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('profile.html')
WebUI.setText(findTestObject('Profile/profile-bio'), 'I enjoy history books too')

// Expected result
BN.verifyTextContains(findTestObject('Profile/bio-counter'), '25/150')

WebUI.closeBrowser()
