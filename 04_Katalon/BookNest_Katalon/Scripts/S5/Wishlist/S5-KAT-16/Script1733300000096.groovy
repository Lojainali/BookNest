import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-16: A book added on its page appears on the wishlist page
 * Owner     : S5   Module: Wishlist
 * Technique : EP
 * Expected  : #wishlist-count shows "3 / 20 books"; #wishlist-items shows "A Brief History of Time"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000007')
WebUI.click(findTestObject('BookDetails/add-to-wishlist'))
BN.waitForMessage()
BN.openPage('wishlist.html')

// Expected result
BN.verifyTextContains(findTestObject('Wishlist/wishlist-count'), '3 / 20 books')
BN.verifyTextContains(findTestObject('Wishlist/wishlist-items'), 'A Brief History of Time')

WebUI.closeBrowser()
