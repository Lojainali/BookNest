import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-16: Marking one notification as read lowers the unread count
 * Owner     : S2   Module: Notifications
 * Technique : EP
 * Expected  : success message "Notification marked as read"; #notif-unread shows "49 unread"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as notify@booknest.test
BN.loginAs('notify@booknest.test', 'Notify123')

// Steps
BN.openPage('notifications.html')
WebUI.click(findTestObject('Notifications/first_unread_mark_as_read'))

// Expected result
BN.verifyMessage('success', 'Notification marked as read')
BN.verifyTextContains(findTestObject('Notifications/notif-unread'), '49 unread')

WebUI.closeBrowser()
