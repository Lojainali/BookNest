import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-08: Delete my own review
 * Owner     : S5   Module: Reviews
 * Technique : EP
 * Expected  : success message "Review deleted successfully"; #review-count shows "1"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: Sara already reviewed "Clean Code"

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000001')
WebUI.click(findTestObject('BookDetails/my_review_delete'))

// Expected result
BN.verifyMessage('success', 'Review deleted successfully')
BN.verifyTextContains(findTestObject('BookDetails/review-count'), '1')

WebUI.closeBrowser()
