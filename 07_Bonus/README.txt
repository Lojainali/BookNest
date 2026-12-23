BONUS - Website security and performance (team)
======================================================================

1) SECURITY (security/)
----------------------------------------------------------------------
 What was tested                                   Result
 SEC-01 SQL-injection text as login email            PASS - 400, rejected
 SEC-02 NoSQL operator {"$ne": null} as email        PASS - 400, rejected
 SEC-03 NoSQL operator {"$gt": ""} as password       PASS - 400, no token
 SEC-04 SQL-injection text in search                 PASS - treated as text, 0 books
 SEC-05 Regex text ".*" in search                    PASS - escaped, 0 books
 SEC-06 XSS payload stored in a review               PASS - stored/returned as plain text
 SEC-XSS XSS payload shown in the browser            PASS - shown as text, script did not run
 SEC-07 Made-up session token                        PASS - 401
 SEC-08 Expired session token                        PASS - 401 "Session expired"
 SEC-09 Password hash never returned                 PASS
 SEC-10 Normal user on an admin route                PASS - 403
 SEC-11 Brute force (5 wrong passwords)              PASS - account locked (423)
 SEC-12 Session timeout (SESSION_MINUTES=1)          PASS - 200 after login, 401 after 65 s idle
 CAPTCHA: not used by BookNest (the login lock after 5 wrong passwords is used instead).

 Full output: security/security-results.txt   Screenshot: security/evidence/SEC-XSS.png
 How the system is protected:
  - every input is checked in src/validators.js; only plain strings/numbers reach MongoDB
  - search text is escaped before it is used in a regular expression
  - the website shows user text with textContent (never innerHTML)
  - passwords are hashed with scrypt + salt; sessions expire after SESSION_MINUTES of inactivity

 Run again (BookNest running):
   node 07_Bonus/security/security-check.js
   Session timeout too: start a 2nd BookNest with SESSION_MINUTES=1 and PORT=3001, then
   set TIMEOUT_URL=http://localhost:3001 before the command above.
   XSS in the browser (from 05_Selenium): node ../07_Bonus/security/xss-check.js

2) PERFORMANCE WITH APACHE JMETER (jmeter/)
----------------------------------------------------------------------
 Plan: jmeter/booknest-load.jmx - 20 users, 10 s ramp-up, 5 loops, 3 requests each
       (home page, GET /api/books, GET /api/books?q=code) = 300 requests.
       Small on purpose so it does not overload the server.
 Run:  jmeter -n -t booknest-load.jmx -l results/results.jtl -e -o results/html-report
       (Apache JMeter 5.6.3, Java 21; BookNest on localhost:3000 with MongoDB Atlas)

 Results (4 Dec 2026)                 Samples  Errors  Average  Median  90%   Max     Throughput
   Home page (index.html)               100     0.00%    1.5 ms    1 ms   2 ms   26 ms   10.1/s
   API - all books (GET /api/books)     100     0.00%   63.3 ms   61 ms  63 ms  119 ms   10.1/s
   API - search code                    100     0.00%   59.0 ms   59 ms  60 ms   68 ms   10.1/s
   Total                                300     0.00%   41.2 ms   59 ms  61 ms  119 ms   29.9/s

 Conclusion: with 20 users at the same time every request succeeded; API answers stay
 around 60 ms (most of it is the round trip to the cloud database) and pages load in ~2 ms.
 Full report: jmeter/results/html-report/index.html   Raw data: jmeter/results/results.jtl
