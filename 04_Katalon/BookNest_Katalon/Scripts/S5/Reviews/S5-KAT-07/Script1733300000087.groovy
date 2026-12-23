import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-07: Edit my own review (rating 5 -> 3)
 * Owner     : S5   Module: Reviews
 * Technique : EP
 * Expected  : success message "Review updated successfully"; #avg-rating shows "3.5"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: Sara already reviewed "Clean Code" with rating 5; Omar rated it 4

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000001')
WebUI.click(findTestObject('BookDetails/my_review_edit'))
WebUI.setText(findTestObject('BookDetails/review-rating'), '3')
WebUI.setText(findTestObject('BookDetails/review-comment'), 'Good but long.')
WebUI.click(findTestObject('BookDetails/review-submit'))

// Expected result
BN.verifyMessage('success', 'Review updated successfully')
BN.verifyTextContains(findTestObject('BookDetails/avg-rating'), '3.5')

WebUI.closeBrowser()
