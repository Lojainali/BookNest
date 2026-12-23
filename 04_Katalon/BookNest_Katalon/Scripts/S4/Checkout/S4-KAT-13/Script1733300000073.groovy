import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-13: Address made only of spaces is rejected
 * Owner     : S4   Module: Checkout
 * Technique : EP
 * Expected  : error message "Address must be 10-100 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('checkout.html')
WebUI.setText(findTestObject('Checkout/checkout-address'), '            ')
WebUI.selectOptionByValue(findTestObject('Checkout/checkout-city'), 'Alexandria', false)
WebUI.setText(findTestObject('Checkout/checkout-phone'), '01234567890')
WebUI.click(findTestObject('Checkout/checkout-submit'))

// Expected result
BN.verifyMessage('error', 'Address must be 10-100 characters')

WebUI.closeBrowser()
