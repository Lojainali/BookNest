import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-16: Subtotal 501 EGP (just above 500) gets free shipping
 * Owner     : S4   Module: Checkout
 * Technique : BVA
 * Expected  : goes to pay.html; success message "total 501.00 EGP"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as buyer501@booknest.test
BN.loginAs('buyer501@booknest.test', 'Buyer1234')

// Steps
BN.openPage('checkout.html')
WebUI.setText(findTestObject('Checkout/checkout-address'), '7 Corniche Road, Smouha')
WebUI.selectOptionByValue(findTestObject('Checkout/checkout-city'), 'Alexandria', false)
WebUI.setText(findTestObject('Checkout/checkout-phone'), '01234567890')
WebUI.click(findTestObject('Checkout/checkout-submit'))

// Expected result
BN.verifyUrlContains('pay.html')
BN.verifyMessage('success', 'total 501.00 EGP')

WebUI.closeBrowser()
