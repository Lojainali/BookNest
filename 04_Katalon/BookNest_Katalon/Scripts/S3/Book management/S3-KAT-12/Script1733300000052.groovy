import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-12: Stock -1 is rejected (minimum - 1)
 * Owner     : S3   Module: Book management (admin)
 * Technique : BVA
 * Expected  : error message "Stock must be a whole number between 0 and 500"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as admin@booknest.test
BN.loginAs('admin@booknest.test', 'Admin1234')

// Steps
BN.openPage('admin.html')
WebUI.setText(findTestObject('Admin/admin-title'), 'Domain-Driven Design')
WebUI.setText(findTestObject('Admin/admin-author'), 'Eric Evans')
WebUI.selectOptionByValue(findTestObject('Admin/admin-category'), 'Programming', false)
WebUI.setText(findTestObject('Admin/admin-price'), '480')
WebUI.setText(findTestObject('Admin/admin-stock'), '-1')
WebUI.setText(findTestObject('Admin/admin-description'), '')
WebUI.click(findTestObject('Admin/admin-submit'))

// Expected result
BN.verifyMessage('error', 'Stock must be a whole number between 0 and 500')

WebUI.closeBrowser()
