import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-17: The cart is empty after placing an order
 * Owner     : S4   Module: Checkout
 * Technique : EP
 * Expected  : #cart-empty shows "Your cart is empty"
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
BN.openPage('cart.html')

// Expected result
BN.verifyTextContains(findTestObject('Cart/cart-empty'), 'Your cart is empty')

WebUI.closeBrowser()
