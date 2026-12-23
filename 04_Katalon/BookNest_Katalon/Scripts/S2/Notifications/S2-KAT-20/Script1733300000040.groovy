import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-20: Visitor who is not logged in is sent to the login page
 * Owner     : S2   Module: Notifications
 * Technique : EP
 * Expected  : goes to login.html; error message "Please log in first"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
WebUI.navigateToUrl(BN.url('notifications.html'))

// Expected result
BN.verifyUrlContains('login.html')
BN.verifyMessage('error', 'Please log in first')

WebUI.closeBrowser()
