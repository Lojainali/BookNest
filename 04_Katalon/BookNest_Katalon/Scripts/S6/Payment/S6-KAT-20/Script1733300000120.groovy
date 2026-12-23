import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S6-KAT-20: Card that expires this month is still accepted
 * Owner     : S6   Module: Payment
 * Technique : BVA
 * Expected  : success message "Payment successful"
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
WebUI.setText(findTestObject('Payment/pay-card'), '4111111111111111')
WebUI.setText(findTestObject('Payment/pay-month'), BN.thisMonth())
WebUI.setText(findTestObject('Payment/pay-year'), BN.year(0))
WebUI.setText(findTestObject('Payment/pay-cvv'), '789')
WebUI.click(findTestObject('Payment/pay-submit'))

// Expected result
BN.verifyMessage('success', 'Payment successful')

WebUI.closeBrowser()
