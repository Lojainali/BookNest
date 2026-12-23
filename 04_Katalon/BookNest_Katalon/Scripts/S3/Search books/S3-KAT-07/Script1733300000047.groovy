import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-07: Price range 499-501 around the 500 EGP book
 * Owner     : S3   Module: Search books
 * Technique : BVA
 * Expected  : #result-count shows "3 books found"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), '')
WebUI.setText(findTestObject('Search/search-min'), '499')
WebUI.setText(findTestObject('Search/search-max'), '501')
WebUI.click(findTestObject('Search/search-submit'))

// Expected result
BN.verifyTextContains(findTestObject('Search/result-count'), '3 books found')

WebUI.closeBrowser()
