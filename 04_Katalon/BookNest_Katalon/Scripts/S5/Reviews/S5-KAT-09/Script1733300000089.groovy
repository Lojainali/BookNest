import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-09: Another user's review has no Edit or Delete buttons
 * Owner     : S5   Module: Reviews
 * Technique : EP
 * Expected  : #review-count shows "1"; 0 x .review-edit; 0 x .review-delete
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()
// Precondition: "Atomic Habits" has only Omar's review

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000003')

// Expected result
BN.verifyTextContains(findTestObject('BookDetails/review-count'), '1')
BN.verifyCount('.review-edit', 0)
BN.verifyCount('.review-delete', 0)

WebUI.closeBrowser()
