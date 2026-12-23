import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-14: Full wishlist: adding a book already in it reports a duplicate
 * Owner     : S5   Module: Wishlist
 * Technique : EP
 * Expected  : error message "Book is already in your wishlist"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as wish20@booknest.test
BN.loginAs('wish20@booknest.test', 'Wish1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000001')
WebUI.click(findTestObject('BookDetails/add-to-wishlist'))

// Expected result
BN.verifyMessage('error', 'Book is already in your wishlist')

WebUI.closeBrowser()
