import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-18: Moving a book that is already in the cart adds one more copy
 * Owner     : S5   Module: Wishlist
 * Technique : EP
 * Expected  : success message "Moved to cart"; #nav-cart-count shows "4"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000002')
WebUI.setText(findTestObject('BookDetails/cart-qty'), '1')
WebUI.click(findTestObject('BookDetails/add-to-cart'))
BN.waitForMessage()
BN.openPage('wishlist.html')
WebUI.click(findTestObject('Wishlist/wishlist-item-wishlist-move', [('id') : 'b00000000000000000000002']))

// Expected result
BN.verifyMessage('success', 'Moved to cart')
BN.verifyTextContains(findTestObject('Common/nav-cart-count'), '4')

WebUI.closeBrowser()
