import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S4-KAT-03: Quantity written as text is rejected
 * Owner     : S4   Module: Cart
 * Technique : EP
 * Expected  : error message "Quantity must be a whole number between 1 and 10"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as omar@booknest.test
BN.loginAs('omar@booknest.test', 'Omar2026Omar2026Omar')

// Steps
BN.openPage('book.html?id=b00000000000000000000003')
WebUI.setText(findTestObject('BookDetails/cart-qty'), 'two')
WebUI.click(findTestObject('BookDetails/add-to-cart'))

// Expected result
BN.verifyMessage('error', 'Quantity must be a whole number between 1 and 10')

WebUI.closeBrowser()
