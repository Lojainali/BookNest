import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-06: Comment made only of spaces is rejected
 * Owner     : S5   Module: Reviews
 * Technique : EP
 * Expected  : error message "Comment must be 5-200 characters"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Precondition: logged in as sara@booknest.test
BN.loginAs('sara@booknest.test', 'Sara1234')

// Steps
BN.openPage('book.html?id=b00000000000000000000002')
WebUI.setText(findTestObject('BookDetails/review-rating'), '3')
WebUI.setText(findTestObject('BookDetails/review-comment'), '        ')
WebUI.click(findTestObject('BookDetails/review-submit'))

// Expected result
BN.verifyMessage('error', 'Comment must be 5-200 characters')

WebUI.closeBrowser()
