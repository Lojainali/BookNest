import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-17: Author of 2 characters is rejected (minimum - 1)
 * Owner     : S3   Module: Book management (admin)
 * Technique : BVA
 * Expected  : error message "Author must be 3-50 characters"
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
WebUI.setText(findTestObject('Admin/admin-author'), 'Al')
WebUI.selectOptionByValue(findTestObject('Admin/admin-category'), 'Programming', false)
WebUI.setText(findTestObject('Admin/admin-price'), '480')
WebUI.setText(findTestObject('Admin/admin-stock'), '9')
WebUI.setText(findTestObject('Admin/admin-description'), '')
WebUI.click(findTestObject('Admin/admin-submit'))

// Expected result
BN.verifyMessage('error', 'Author must be 3-50 characters')

WebUI.closeBrowser()
