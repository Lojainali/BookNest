import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-18: The new order appears as pending in My orders
 * Owner     : S4   Module: Checkout
 * Technique : EP
 * Expected  : 4 x [data-testid='order-row']; 2 x .order-status.pending
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('checkout.html')
WebUI.setText(findTestObject('Checkout/checkout-address'), '7 Corniche Road, Smouha')
WebUI.selectOptionByValue(findTestObject('Checkout/checkout-city'), 'Alexandria', false)
WebUI.setText(findTestObject('Checkout/checkout-phone'), '01234567890')
WebUI.click(findTestObject('Checkout/checkout-submit'))
BN.verifyUrlContains('pay.html')
BN.waitForMessage()
BN.openPage('orders.html')

// Expected result
BN.verifyCount('[data-testid=\'order-row\']', 4)
BN.verifyCount('.order-status.pending', 2)

WebUI.closeBrowser()
