import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S3-KAT-09: Open a book from the search results
 * Owner     : S3   Module: Search books
 * Technique : EP
 * Expected  : goes to book.html; #book-title shows "The Hobbit"; #book-author shows "J.R.R. Tolkien"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('index.html')
WebUI.setText(findTestObject('Search/search-text'), 'Hobbit')
WebUI.setText(findTestObject('Search/search-min'), '')
WebUI.setText(findTestObject('Search/search-max'), '')
WebUI.click(findTestObject('Search/search-submit'))
BN.verifyTextContains(findTestObject('Search/result-count'), '1 book found')
WebUI.click(findTestObject('Search/first_result_title'))

// Expected result
BN.verifyUrlContains('book.html')
BN.verifyTextContains(findTestObject('BookDetails/book-title'), 'The Hobbit')
BN.verifyTextContains(findTestObject('BookDetails/book-author'), 'J.R.R. Tolkien')

WebUI.closeBrowser()
