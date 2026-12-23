import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-04: Text and category together ("code" in Programming)
 * Owner     : S3   Module: Search books
 * Technique : EP
 * Expected  : #result-count shows "2 books found"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), 'code')
WebUI.selectOptionByValue(findTestObject('Search/search-category'), 'Programming', false)
WebUI.setText(findTestObject('Search/search-min'), '')
WebUI.setText(findTestObject('Search/search-max'), '')
WebUI.click(findTestObject('Search/search-submit'))

// Expected result
BN.verifyTextContains(findTestObject('Search/result-count'), '2 books found')

WebUI.closeBrowser()
