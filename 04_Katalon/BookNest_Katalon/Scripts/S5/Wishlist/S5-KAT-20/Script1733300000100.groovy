import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-20: Clicking a wishlist title opens the book page
 * Owner     : S5   Module: Wishlist
 * Technique : EP
 * Expected  : goes to book.html; #book-title shows "Sapiens"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('wishlist.html')
WebUI.click(findTestObject('Wishlist/wishlist-item-wishlist-title', [('id') : 'b00000000000000000000004']))

// Expected result
BN.verifyUrlContains('book.html')
BN.verifyTextContains(findTestObject('BookDetails/book-title'), 'Sapiens')

WebUI.closeBrowser()
