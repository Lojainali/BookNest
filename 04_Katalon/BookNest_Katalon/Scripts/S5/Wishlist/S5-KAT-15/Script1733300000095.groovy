import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-15: After removing one, a new book can be added again (20 / 20)
 * Owner     : S5   Module: Wishlist
 * Technique : BVA
 * Expected  : success message "Added to wishlist (20/20)"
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
BN.waitForMessage()
BN.openPage('book.html?id=b00000000000000000000021')
WebUI.click(findTestObject('BookDetails/add-to-wishlist'))

// Expected result
BN.verifyMessage('success', 'Added to wishlist (20/20)')

WebUI.closeBrowser()
