import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-18: Card number containing letters is rejected
 * Owner     : S6   Module: Payment
 * Technique : EP
 * Expected  : error message "Card number must be exactly 16 digits"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('pay.html?order=c00000000000000000000001')
WebUI.setText(findTestObject('Payment/pay-name'), 'Sara Ahmed')
WebUI.setText(findTestObject('Payment/pay-card'), '4111abcd11111111')
WebUI.setText(findTestObject('Payment/pay-month'), '6')
WebUI.setText(findTestObject('Payment/pay-year'), BN.year(2))
WebUI.setText(findTestObject('Payment/pay-cvv'), '789')
WebUI.click(findTestObject('Payment/pay-submit'))

// Expected result
BN.verifyMessage('error', 'Card number must be exactly 16 digits')

WebUI.closeBrowser()
