import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-15: Phone that starts with 03 is rejected
 * Owner     : S4   Module: Checkout
 * Technique : EP
 * Expected  : error message "Phone must be 11 digits and start with 01"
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
WebUI.setText(findTestObject('Checkout/checkout-phone'), '03123456789')
WebUI.click(findTestObject('Checkout/checkout-submit'))

// Expected result
BN.verifyMessage('error', 'Phone must be 11 digits and start with 01')

WebUI.closeBrowser()
