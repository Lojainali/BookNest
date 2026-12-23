import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-20: Decimal price 99.99 is accepted and shown
 * Owner     : S3   Module: Book management (admin)
 * Technique : EP
 * Expected  : success message "Book added successfully"; #admin-books shows "99.99 EGP"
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
WebUI.setText(findTestObject('Admin/admin-price'), '99.99')
WebUI.setText(findTestObject('Admin/admin-stock'), '9')
WebUI.setText(findTestObject('Admin/admin-description'), '')
WebUI.click(findTestObject('Admin/admin-submit'))

// Expected result
BN.verifyMessage('success', 'Book added successfully')
BN.verifyTextContains(findTestObject('Admin/admin-books'), '99.99 EGP')

WebUI.closeBrowser()
