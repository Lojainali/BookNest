import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-19: User with a single notification sees 1 of 1
 * Owner     : S2   Module: Notifications
 * Technique : BVA
 * Expected  : #notif-shown shows "Showing 1 of 1"; #notif-unread shows "1 unread"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as omar@booknest.test
BN.loginAs('omar@booknest.test', 'Omar2026Omar2026Omar')

// Steps
BN.openPage('notifications.html')

// Expected result
BN.verifyTextContains(findTestObject('Notifications/notif-shown'), 'Showing 1 of 1')
BN.verifyTextContains(findTestObject('Notifications/notif-unread'), '1 unread')

WebUI.closeBrowser()
