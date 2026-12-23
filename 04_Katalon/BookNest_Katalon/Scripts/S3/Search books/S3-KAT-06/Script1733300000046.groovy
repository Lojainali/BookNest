import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-06: Minimum price 1000 (upper boundary) finds the 1000 EGP book
 * Owner     : S3   Module: Search books
 * Technique : BVA
 * Expected  : #result-count shows "1 book found"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), '')
WebUI.setText(findTestObject('Search/search-min'), '1000')
WebUI.setText(findTestObject('Search/search-max'), '')
WebUI.click(findTestObject('Search/search-submit'))

// Expected result
BN.verifyTextContains(findTestObject('Search/result-count'), '1 book found')

WebUI.closeBrowser()
