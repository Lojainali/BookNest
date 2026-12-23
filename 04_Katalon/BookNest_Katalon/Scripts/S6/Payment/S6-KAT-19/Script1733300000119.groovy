import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-19: A cancelled order cannot be paid
 * Owner     : S6   Module: Payment
 * Technique : EP
 * Expected  : error message "Cancelled orders cannot be paid"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('pay.html?order=c00000000000000000000003')
WebUI.setText(findTestObject('Payment/pay-name'), 'Sara Ahmed')
WebUI.setText(findTestObject('Payment/pay-card'), '4111111111111111')
WebUI.setText(findTestObject('Payment/pay-month'), '6')
WebUI.setText(findTestObject('Payment/pay-year'), BN.year(2))
WebUI.setText(findTestObject('Payment/pay-cvv'), '789')
WebUI.click(findTestObject('Payment/pay-submit'))

// Expected result
BN.verifyMessage('error', 'Cancelled orders cannot be paid')

WebUI.closeBrowser()
