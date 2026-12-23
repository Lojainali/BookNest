import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-16: Title of 101 characters is rejected (maximum + 1)
 * Owner     : S3   Module: Book management (admin)
 * Technique : BVA
 * Expected  : error message "Title must be 3-100 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as admin@booknest.test
BN.loginAs('admin@booknest.test', 'Admin1234')

// Steps
BN.openPage('admin.html')
WebUI.setText(findTestObject('Admin/admin-title'), 'T' * 101)
WebUI.setText(findTestObject('Admin/admin-author'), 'Eric Evans')
WebUI.selectOptionByValue(findTestObject('Admin/admin-category'), 'Programming', false)
WebUI.setText(findTestObject('Admin/admin-price'), '480')
WebUI.setText(findTestObject('Admin/admin-stock'), '9')
WebUI.setText(findTestObject('Admin/admin-description'), '')
WebUI.click(findTestObject('Admin/admin-submit'))

// Expected result
BN.verifyMessage('error', 'Title must be 3-100 characters')

WebUI.closeBrowser()
