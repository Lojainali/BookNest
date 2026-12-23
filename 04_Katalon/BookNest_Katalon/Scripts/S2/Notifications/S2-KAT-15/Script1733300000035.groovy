import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-15: Negative limit is rejected
 * Owner     : S2   Module: Notifications
 * Technique : EP
 * Expected  : error message "Limit must be a whole number between 1 and 50"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as notify@booknest.test
BN.loginAs('notify@booknest.test', 'Notify123')

// Steps
BN.openPage('notifications.html')
WebUI.setText(findTestObject('Notifications/notif-limit'), '-1')
WebUI.click(findTestObject('Notifications/notif-load'))

// Expected result
BN.verifyMessage('error', 'Limit must be a whole number between 1 and 50')

WebUI.closeBrowser()
