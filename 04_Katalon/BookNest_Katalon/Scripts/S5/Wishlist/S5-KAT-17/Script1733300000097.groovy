import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-17: Removing every book shows the empty message
 * Owner     : S5   Module: Wishlist
 * Technique : EP
 * Expected  : success message "Removed from wishlist"; #wishlist-empty shows "Your wishlist is empty"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('wishlist.html')
WebUI.click(findTestObject('Wishlist/wishlist-item-wishlist-remove', [('id') : 'b00000000000000000000002']))
BN.verifyTextContains(findTestObject('Wishlist/wishlist-count'), '1 / 20 books')
WebUI.click(findTestObject('Wishlist/wishlist-item-wishlist-remove', [('id') : 'b00000000000000000000004']))

// Expected result
BN.verifyMessage('success', 'Removed from wishlist')
BN.verifyTextContains(findTestObject('Wishlist/wishlist-empty'), 'Your wishlist is empty')

WebUI.closeBrowser()
