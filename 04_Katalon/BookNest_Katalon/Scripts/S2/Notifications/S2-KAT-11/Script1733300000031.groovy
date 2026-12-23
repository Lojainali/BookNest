import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-11: Limit 2 (minimum + 1) shows two notifications
 * Owner     : S2   Module: Notifications
 * Technique : BVA
 * Expected  : #notif-shown shows "Showing 2 of 55"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as notify@booknest.test
BN.loginAs('notify@booknest.test', 'Notify123')

// Steps
BN.openPage('notifications.html')
WebUI.setText(findTestObject('Notifications/notif-limit'), '2')
WebUI.click(findTestObject('Notifications/notif-load'))

// Expected result
BN.verifyTextContains(findTestObject('Notifications/notif-shown'), 'Showing 2 of 55')

WebUI.closeBrowser()
