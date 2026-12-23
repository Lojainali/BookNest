import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-12: Limit 49 (maximum - 1) shows 49 notifications
 * Owner     : S2   Module: Notifications
 * Technique : BVA
 * Expected  : #notif-shown shows "Showing 49 of 55"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as notify@booknest.test
BN.loginAs('notify@booknest.test', 'Notify123')

// Steps
BN.openPage('notifications.html')
WebUI.setText(findTestObject('Notifications/notif-limit'), '49')
WebUI.click(findTestObject('Notifications/notif-load'))

// Expected result
BN.verifyTextContains(findTestObject('Notifications/notif-shown'), 'Showing 49 of 55')

WebUI.closeBrowser()
