import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-01: Rating 2 (minimum + 1) is accepted
 * Owner     : S5   Module: Reviews
 * Technique : BVA
 * Expected  : success message "Review added successfully"; #avg-rating shows "2"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000002')
WebUI.setText(findTestObject('BookDetails/review-rating'), '2')
WebUI.setText(findTestObject('BookDetails/review-comment'), 'Not bad overall.')
WebUI.click(findTestObject('BookDetails/review-submit'))

// Expected result
BN.verifyMessage('success', 'Review added successfully')
BN.verifyTextContains(findTestObject('BookDetails/avg-rating'), '2')

WebUI.closeBrowser()
