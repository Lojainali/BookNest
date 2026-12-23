import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-16: Name on card of 2 characters is rejected (minimum - 1)
 * Owner     : S6   Module: Payment
 * Technique : BVA
 * Expected  : error message "Name on card must be 3-40 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('pay.html?order=c00000000000000000000001')
WebUI.setText(findTestObject('Payment/pay-name'), 'Sa')
WebUI.setText(findTestObject('Payment/pay-card'), '4111111111111111')
WebUI.setText(findTestObject('Payment/pay-month'), '6')
WebUI.setText(findTestObject('Payment/pay-year'), BN.year(2))
WebUI.setText(findTestObject('Payment/pay-cvv'), '789')
WebUI.click(findTestObject('Payment/pay-submit'))

// Expected result
BN.verifyMessage('error', 'Name on card must be 3-40 characters')

WebUI.closeBrowser()
