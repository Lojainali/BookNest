KATALON STUDIO PROJECT - BookNest_Katalon (Part B)
======================================================================
 Open:   Katalon Studio -> File -> Open Project -> select this folder: BookNest_Katalon
 Start BookNest first (00_BookNest_App: npm start). The tests use http://localhost:3000
 (set the environment variable BOOKNEST_URL before starting Katalon to use another address).

 One test suite per student (Test Suites):
   S1 - All cases   S1-KAT-01 ... S1-KAT-20   Login, Signup
   S2 - All cases   S2-KAT-01 ... S2-KAT-20   User profile, Notifications
   S3 - All cases   S3-KAT-01 ... S3-KAT-20   Search books, Book management
   S4 - All cases   S4-KAT-01 ... S4-KAT-20   Cart, Checkout
   S5 - All cases   S5-KAT-01 ... S5-KAT-20   Reviews, Wishlist
   S6 - All cases   S6-KAT-01 ... S6-KAT-20   Password reset, Payment
 Run a suite: open it, then Action > Run > Chrome (or the Run button). Katalon saves the
 execution report in BookNest_Katalon/Reports/<date>/.

 EXECUTION REPORTS (Katalon Studio 11.7, Chrome 158, 4 Dec 2026) - Execution_Reports/Sn/
   S1 20/20 passed   S2 20/20 passed   S3 20/20 passed   S4 20/20 passed   S5 20/20 passed   S6 20/20 passed
   Sn-katalon-report.html (open in a browser), Sn-katalon-report.csv, Sn-JUnit_Report.xml, Sn-katalon-console.log

 If Chrome is a portable copy (not installed), set its path in Project > Settings >
 Desired Capabilities > Web UI > Chrome: binary = <path to chrome.exe>.

 Structure
   Test Cases/Sn/<module>/Sn-KAT-nn    one test case per case id (script under Scripts/)
   Object Repository/<page>/...         CSS locators by id / data-testid (stable locators)
   Keywords/booknest/BN.groovy          shared keywords: resetData, openPage, loginAs,
                                        verifyMessage, verifyTextContains, verifyCount ...

 Every test case: BN.resetData() -> open browser -> (log in) -> steps -> checks -> close browser.
 After running the suites, run "node tools/build-workbook.js" to copy the Katalon results
 (from Reports/**/JUnit_Report.xml) into the team workbook.
