import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-19: Cancel a pending order from My orders
 * Owner     : S4   Module: Checkout
 * Technique : EP
 * Expected  : success message "Order cancelled"; 0 x .order-cancel
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('orders.html')
WebUI.click(findTestObject('Orders/order-row-order-cancel', [('id') : 'c00000000000000000000001']))

// Expected result
BN.verifyMessage('success', 'Order cancelled')
BN.verifyCount('.order-cancel', 0)

WebUI.closeBrowser()
