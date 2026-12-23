import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-20: A paid order has no Cancel button, a pending one has
 * Owner     : S4   Module: Checkout
 * Technique : EP
 * Expected  : 0 x [data-order-id='c00000000000000000000002'] .order-cancel; 1 x [data-order-id='c00000000000000000000001'] .order-cancel
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('orders.html')

// Expected result
BN.verifyCount('[data-order-id=\'c00000000000000000000002\'] .order-cancel', 0)
BN.verifyCount('[data-order-id=\'c00000000000000000000001\'] .order-cancel', 1)

WebUI.closeBrowser()
