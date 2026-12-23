import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-13: Stock 500 (maximum) is accepted
 * Owner     : S3   Module: Book management (admin)
 * Technique : BVA
 * Expected  : success message "Book added successfully"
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
WebUI.setText(findTestObject('Admin/admin-stock'), '500')
WebUI.setText(findTestObject('Admin/admin-description'), '')
WebUI.click(findTestObject('Admin/admin-submit'))

// Expected result
BN.verifyMessage('success', 'Book added successfully')

WebUI.closeBrowser()
