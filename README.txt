=====================================================================
 TeamName - CS442 Software Construction Quality - Final Project
 System under test: BookNest (online bookstore: website + REST API)
=====================================================================

TEAM MEMBERS AND OWNED MODULES
---------------------------------------------------------------------
 Id  Name                                       Student ID  Owned modules (feature group)
 S1  Eslam Mohamed Mahmoud Abdelghany Mohamed   220345      Login, Signup (User authentication)
 S2  Lojain Ali                                 237005      User profile (User profile), Notifications (Notifications)
 S3  Amira Mohamed Abdelaal Abdalla             237035      Search books (Search), Book management (Content management)
 S4  Gaser Ahmed Abdelnaim Bahgat               231785      Cart, Checkout (Checkout)
 S5  Omer Khaled                                193687      Reviews, Wishlist (Social features)
 S6  Abdelrahman Ahmed                          244525      Password reset (User authentication), Payment (Payment)

 Every module has one owner and every student owns 2 modules (12 modules).
 Each owned module has 10 Katalon (Sn-KAT-nn),
 10 Selenium (Sn-SEL-nn) and 10 API (Sn-API-nn) cases designed with EP + BVA.
 Total: 360 cases (120 per tool), 67 negative API cases (at least 5 per module).

BASE URL / HOW TO RUN BOOKNEST
---------------------------------------------------------------------
 Website: http://localhost:3000        API: http://localhost:3000/api
 Tip: unzip to a short folder (for example C:\CS442) - Windows has a
 260-character path limit that breaks some tools in very deep folders.

 1. Install Node.js 18 or later.
 2. cd 00_BookNest_App
 3. npm install
 4. Copy .env.example to .env. No database is needed: with MONGODB_URI empty,
    BookNest starts its own temporary MongoDB with the test data. To use a real
    database put its string in MONGODB_URI (our MongoDB Atlas cluster, or
    mongodb://127.0.0.1:27017/booknest). Keep ENABLE_TEST_ROUTES=true.
 5. npm start      -> "BookNest is running at http://localhost:3000"
    The first start inserts the test data. "npm run reset-data" resets it.

TEST ACCOUNTS (seeded)
---------------------------------------------------------------------
 sara@booknest.test       Sara1234              normal user (cart, orders, reviews...)
 omar@booknest.test       Omar2026Omar2026Omar  normal user, empty cart
 admin@booknest.test      Admin1234             administrator (book management)
 three@ / four@ / locked@booknest.test   Three1234 / Four1234 / Locked123  (3/4/5 failed logins)
 reset@booknest.test      Reset1234   valid reset code 246810
 expired@booknest.test    Expired123  expired reset code 135790
 wish19@ / wish20@booknest.test          Wish1234    (19 / 20 books in wishlist)
 notify@booknest.test     Notify123   55 notifications
 buyer499@ / buyer500@ / buyer501@booknest.test  Buyer1234 (cart of 499/500/501 EGP)
 late@booknest.test       Late1234    cart with more copies than the stock
 Test cards: 4111 1111 1111 1111 (approved), 4000 0000 0000 0002 (declined)

TOOL VERSIONS
---------------------------------------------------------------------
 Node.js 22, Express 5, Mongoose 8, MongoDB Atlas (MongoDB 8, M0 free tier)
 selenium-webdriver 4.x + Mocha 11 + Mochawesome, Google Chrome 158 + chromedriver 158
 Katalon Studio 11.7 (free), Postman + Newman 6, Jest 30 (fetch), JMeter 5.6.3 (bonus)

FOLDERS
---------------------------------------------------------------------
 00_BookNest_App/    the system under test (website + API source code, screenshots/ of its pages)
 01_Documentation/   documents 1, 2, 4, 7, 8, 9, Run-Instructions.txt and
                     Execution_Evidence/S1..S6_Execution_Evidence.docx (screenshots of every tool)
 02_Test_Cases/      3-Test-Cases-BookNest.xlsx and S1_design ... S6_design
 03_Defects/         defect triage workbook and the no-defect statement
 04_Katalon/         Katalon project BookNest_Katalon (one test suite per student)
 05_Selenium/        Selenium JavaScript project: tests/S1 ... tests/S6, reports, evidence
 06_API_Testing/     Postman collection + Jest project: tests/S1 ... tests/S6, reports
                     (reports/postman: screenshots of the Postman app runs)
 07_Bonus/           security notes and JMeter plan

 See 01_Documentation/Run-Instructions.txt for how to run every student's tests.
