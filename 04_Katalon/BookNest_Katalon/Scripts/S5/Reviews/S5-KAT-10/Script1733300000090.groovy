import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-10: Average rating and number of reviews are shown to visitors
 * Owner     : S5   Module: Reviews
 * Technique : EP
 * Expected  : #avg-rating shows "4.5"; #review-count shows "2"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
BN.openPage('book.html?id=b00000000000000000000001')

// Expected result
BN.verifyTextContains(findTestObject('BookDetails/avg-rating'), '4.5')
BN.verifyTextContains(findTestObject('BookDetails/review-count'), '2')

WebUI.closeBrowser()
