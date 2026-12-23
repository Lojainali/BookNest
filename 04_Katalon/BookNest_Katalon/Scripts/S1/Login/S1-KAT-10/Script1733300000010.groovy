import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S1-KAT-10: Logged-in user logs out
 * Owner     : S1   Module: Login
 * Technique : EP
 * Expected  : success message "Logged out successfully"; #nav-login shows "Log in"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('index.html')
WebUI.click(findTestObject('Common/nav-logout'))

// Expected result
BN.verifyMessage('success', 'Logged out successfully')
BN.verifyTextContains(findTestObject('Common/nav-login'), 'Log in')

WebUI.closeBrowser()
