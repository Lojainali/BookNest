import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-01: Quantity 2 (minimum + 1) is accepted
 * Owner     : S4   Module: Cart
 * Technique : BVA
 * Expected  : success message "Cart now has 2 item(s)"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as omar@booknest.test
BN.loginAs('omar@booknest.test', 'Omar2026Omar2026Omar')

// Steps
BN.openPage('book.html?id=b00000000000000000000003')
WebUI.setText(findTestObject('BookDetails/cart-qty'), '2')
WebUI.click(findTestObject('BookDetails/add-to-cart'))

// Expected result
BN.verifyMessage('success', 'Cart now has 2 item(s)')

WebUI.closeBrowser()
