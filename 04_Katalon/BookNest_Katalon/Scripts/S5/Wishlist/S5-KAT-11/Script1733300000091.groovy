import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-11: Wishlist with 19 books (maximum - 1) shows 19 / 20
 * Owner     : S5   Module: Wishlist
 * Technique : BVA
 * Expected  : #wishlist-count shows "19 / 20 books"; 19 x [data-testid='wishlist-item']
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as wish19@booknest.test
BN.loginAs('wish19@booknest.test', 'Wish1234')

// Steps
BN.openPage('wishlist.html')

// Expected result
BN.verifyTextContains(findTestObject('Wishlist/wishlist-count'), '19 / 20 books')
BN.verifyCount('[data-testid=\'wishlist-item\']', 19)

WebUI.closeBrowser()
