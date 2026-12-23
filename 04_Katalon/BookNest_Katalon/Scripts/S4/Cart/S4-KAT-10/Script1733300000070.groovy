import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-10: Changing the quantity to 11 on the cart page is rejected
 * Owner     : S4   Module: Cart
 * Technique : BVA
 * Expected  : error message "Quantity must be a whole number between 1 and 10"; #cart-subtotal shows "700.00 EGP"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('cart.html')
WebUI.setText(findTestObject('Cart/cart-row-cart-qty', [('id') : 'b00000000000000000000001']), '11')
WebUI.click(findTestObject('Cart/cart-row-cart-update', [('id') : 'b00000000000000000000001']))

// Expected result
BN.verifyMessage('error', 'Quantity must be a whole number between 1 and 10')
BN.verifyTextContains(findTestObject('Cart/cart-subtotal'), '700.00 EGP')

WebUI.closeBrowser()
