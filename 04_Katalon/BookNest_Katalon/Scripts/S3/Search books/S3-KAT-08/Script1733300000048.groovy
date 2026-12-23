import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-08: Minimum price written as text is rejected
 * Owner     : S3   Module: Search books
 * Technique : EP
 * Expected  : error message "Minimum price must be a number between 0 and 1000"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), '')
WebUI.setText(findTestObject('Search/search-min'), 'abc')
WebUI.setText(findTestObject('Search/search-max'), '')
WebUI.click(findTestObject('Search/search-submit'))

// Expected result
BN.verifyMessage('error', 'Minimum price must be a number between 0 and 1000')

WebUI.closeBrowser()
