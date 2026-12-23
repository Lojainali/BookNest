import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-06: Adding 8 to 2 copies already in the cart reaches exactly 10
 * Owner     : S4   Module: Cart
 * Technique : BVA
 * Expected  : success message "Cart now has 10 item(s)"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: Sara's cart already has 2 x "Clean Code"

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000001')
WebUI.setText(findTestObject('BookDetails/cart-qty'), '8')
WebUI.click(findTestObject('BookDetails/add-to-cart'))

// Expected result
BN.verifyMessage('success', 'Cart now has 10 item(s)')

WebUI.closeBrowser()
