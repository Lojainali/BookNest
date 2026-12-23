import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

import booknest.BN

/*
 * S5-KAT-19: Visitor who is not logged in is sent to the login page
 * Owner     : S5   Module: Wishlist
 * Technique : EP
 * Expected  : goes to login.html; error message "Please log in first"
 */

// Precondition: the same seeded test data for every case
BN.resetData()
WebUI.openBrowser('')
WebUI.maximizeWindow()

// Steps
WebUI.navigateToUrl(BN.url('wishlist.html'))

// Expected result
BN.verifyUrlContains('login.html')
BN.verifyMessage('error', 'Please log in first')

WebUI.closeBrowser()
