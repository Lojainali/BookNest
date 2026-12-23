import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-02: Search text of 49 characters (maximum - 1) is accepted
 * Owner     : S3   Module: Search books
 * Technique : BVA
 * Expected  : #result-count shows "No books found"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), 'z' * 49)
WebUI.setText(findTestObject('Search/search-min'), '')
WebUI.setText(findTestObject('Search/search-max'), '')
WebUI.click(findTestObject('Search/search-submit'))

// Expected result
BN.verifyTextContains(findTestObject('Search/result-count'), 'No books found')

WebUI.closeBrowser()
