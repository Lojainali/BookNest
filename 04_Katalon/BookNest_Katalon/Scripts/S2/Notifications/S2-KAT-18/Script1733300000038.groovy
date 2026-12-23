import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-18: Mark all as read with 50 unread notifications
 * Owner     : S2   Module: Notifications
 * Technique : EP
 * Expected  : success message "All notifications marked as read (50 updated)"; #notif-unread shows "0 unread"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as notify@booknest.test
BN.loginAs('notify@booknest.test', 'Notify123')

// Steps
BN.openPage('notifications.html')
WebUI.click(findTestObject('Notifications/notif-read-all'))

// Expected result
BN.verifyMessage('success', 'All notifications marked as read (50 updated)')
BN.verifyTextContains(findTestObject('Notifications/notif-unread'), '0 unread')

WebUI.closeBrowser()
