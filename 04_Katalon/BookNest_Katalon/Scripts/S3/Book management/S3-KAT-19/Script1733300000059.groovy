import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-19: Normal user cannot open book management
 * Owner     : S3   Module: Book management (admin)
 * Technique : EP
 * Expected  : error message "Admins only"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('admin.html')

// Expected result
BN.verifyMessage('error', 'Admins only')

WebUI.closeBrowser()
