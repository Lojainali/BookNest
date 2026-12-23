import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S2-KAT-17: Deleting a notification lowers the total
 * Owner     : S2   Module: Notifications
 * Technique : EP
 * Expected  : success message "Notification deleted"; #notif-shown shows "Showing 10 of 54"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as notify@booknest.test
BN.loginAs('notify@booknest.test', 'Notify123')

// Steps
BN.openPage('notifications.html')
WebUI.click(findTestObject('Notifications/first_notification_delete'))

// Expected result
BN.verifyMessage('success', 'Notification deleted')
BN.verifyTextContains(findTestObject('Notifications/notif-shown'), 'Showing 10 of 54')

WebUI.closeBrowser()
