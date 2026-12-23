import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-09: Cart of 500 EGP (boundary) shows free shipping
 * Owner     : S4   Module: Cart
 * Technique : BVA
 * Expected  : #cart-shipping shows "0.00 EGP"; #cart-total shows "500.00 EGP"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as buyer500@booknest.test
BN.loginAs('buyer500@booknest.test', 'Buyer1234')

// Steps
BN.openPage('cart.html')

// Expected result
BN.verifyTextContains(findTestObject('Cart/cart-shipping'), '0.00 EGP')
BN.verifyTextContains(findTestObject('Cart/cart-total'), '500.00 EGP')

WebUI.closeBrowser()
