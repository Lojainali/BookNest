import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-12: Full wishlist (20 books, maximum) shows 20 / 20
 * Owner     : S5   Module: Wishlist
 * Technique : BVA
 * Expected  : #wishlist-count shows "20 / 20 books"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as wish20@booknest.test
BN.loginAs('wish20@booknest.test', 'Wish1234')

// Steps
BN.openPage('wishlist.html')

// Expected result
BN.verifyTextContains(findTestObject('Wishlist/wishlist-count'), '20 / 20 books')

WebUI.closeBrowser()
