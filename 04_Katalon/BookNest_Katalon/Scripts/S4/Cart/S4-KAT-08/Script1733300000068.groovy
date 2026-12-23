import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-08: Cart of 499 EGP (just below 500) shows 50 EGP shipping
 * Owner     : S4   Module: Cart
 * Technique : BVA
 * Expected  : #cart-shipping shows "50.00 EGP"; #cart-total shows "549.00 EGP"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as buyer499@booknest.test
BN.loginAs('buyer499@booknest.test', 'Buyer1234')

// Steps
BN.openPage('cart.html')

// Expected result
BN.verifyTextContains(findTestObject('Cart/cart-shipping'), '50.00 EGP')
BN.verifyTextContains(findTestObject('Cart/cart-total'), '549.00 EGP')

WebUI.closeBrowser()
