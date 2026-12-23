import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-10: Special characters ("C++") do not break the search
 * Owner     : S3   Module: Search books
 * Technique : EP
 * Expected  : #result-count shows "No books found"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), 'C++')
WebUI.setText(findTestObject('Search/search-min'), '')
WebUI.setText(findTestObject('Search/search-max'), '')
WebUI.click(findTestObject('Search/search-submit'))

// Expected result
BN.verifyTextContains(findTestObject('Search/result-count'), 'No books found')

WebUI.closeBrowser()
