import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-11: Address of 11 characters (minimum + 1) is accepted
 * Owner     : S4   Module: Checkout
 * Technique : BVA
 * Expected  : goes to pay.html; success message "Order placed successfully"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('checkout.html')
WebUI.setText(findTestObject('Checkout/checkout-address'), '12 Nile Str')
WebUI.selectOptionByValue(findTestObject('Checkout/checkout-city'), 'Alexandria', false)
WebUI.setText(findTestObject('Checkout/checkout-phone'), '01234567890')
WebUI.click(findTestObject('Checkout/checkout-submit'))

// Expected result
BN.verifyUrlContains('pay.html')
BN.verifyMessage('success', 'Order placed successfully')

WebUI.closeBrowser()
