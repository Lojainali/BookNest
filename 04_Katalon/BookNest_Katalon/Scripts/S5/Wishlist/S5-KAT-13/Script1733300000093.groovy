import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-13: Removing a book from a full wishlist gives 19 / 20
 * Owner     : S5   Module: Wishlist
 * Technique : BVA
 * Expected  : success message "Removed from wishlist"; #wishlist-count shows "19 / 20 books"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as wish20@booknest.test
BN.loginAs('wish20@booknest.test', 'Wish1234')

// Steps
BN.openPage('wishlist.html')
WebUI.click(findTestObject('Wishlist/wishlist-item-wishlist-remove', [('id') : 'b00000000000000000000001']))

// Expected result
BN.verifyMessage('success', 'Removed from wishlist')
BN.verifyTextContains(findTestObject('Wishlist/wishlist-count'), '19 / 20 books')

WebUI.closeBrowser()
