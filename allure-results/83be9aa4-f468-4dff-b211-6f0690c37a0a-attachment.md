# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home\home.spec.ts >> verify Home Page
- Location: tests\home\home.spec.ts:3:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Contact Us', exact: true }) resolved to 2 elements:
    1) <a class="nav-link" href="contact-us.php">Contact Us</a> aka locator('#navbarSupportedContent').getByRole('link', { name: 'Contact Us' })
    2) <a href="contact-us.php">…</a> aka getByRole('link', { name: 'Contact Us' }).nth(1)

Call log:
  - waiting for getByRole('link', { name: 'Contact Us', exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - listitem [ref=e7]:
      - link " info@testingbaba.com" [ref=e8] [cursor=pointer]:
        - /url: mailto:info@testingbaba.com
    - list [ref=e12]:
      - listitem [ref=e13]:
        - link " +91 7983003640" [ref=e14] [cursor=pointer]:
          - /url: tel:+917983003640
  - navigation [ref=e18]:
    - link [ref=e19] [cursor=pointer]:
      - /url: .
      - img [ref=e20]
    - list [ref=e22]:
      - listitem [ref=e23]:
        - link "Home" [ref=e24] [cursor=pointer]:
          - /url: index.php
      - listitem [ref=e25]:
        - link " Course" [ref=e26] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e27]:
        - link " About Us" [ref=e28] [cursor=pointer]:
          - /url: about-us.php
      - listitem [ref=e29]:
        - link " Placement" [ref=e30] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e31]:
        - link " Students" [ref=e32] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e33]:
        - link "Career" [ref=e34] [cursor=pointer]:
          - /url: career.php
      - listitem [ref=e35]:
        - link "Contact Us" [ref=e36] [cursor=pointer]:
          - /url: contact-us.php
  - generic [ref=e39]:
    - heading "Software Testing" [level=1] [ref=e40]
    - list [ref=e41]:
      - listitem [ref=e42]:
        - text: /
        - link "Home" [ref=e43] [cursor=pointer]:
          - /url: .
      - listitem [ref=e44]: Software Testing
  - generic [ref=e49]:
    - generic [ref=e51]:
      - generic [ref=e52]:
        - heading "Software Testing" [level=3] [ref=e53]
        - heading "Software Testing Training Course in Noida" [level=5] [ref=e54]
        - paragraph [ref=e55]: Testing BaBa is your gateway to mastering the art of software testing. Nestled in the heart of educational excellence, this coaching center stands as a beacon for aspiring software testers seeking expertise in the realm of quality assurance. Upon entering the center, you're greeted by an atmosphere pulsating with innovation and dedication. The walls adorned with success stories and accolades of alumni serve as constant inspiration. The ambiance is one of collaboration and growth, where students engage in interactive sessions, workshops, and hands-on exercises, guided by seasoned professionals and industry experts.
      - link "Free Demo Class" [ref=e56] [cursor=pointer]:
        - /url: tel:+917983003640
        - text: Free Demo Class
        - generic [ref=e57]: 
    - generic [ref=e59]:
      - heading "Quick Enquiry" [level=3] [ref=e60]
      - generic [ref=e62]:
        - textbox "Full name" [ref=e65]
        - textbox "Active Email" [ref=e68]
        - textbox "Mobile No" [ref=e71]
        - textbox "Qualification" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e77]:
            - textbox [disabled]: 7 3 D C 5
            - button [ref=e78] [cursor=pointer]
          - textbox "Enter captcha" [ref=e81]
        - generic:
          - button "Send Request"
  - heading "Our Placements companies" [level=4] [ref=e87]
  - generic [ref=e103]:
    - generic [ref=e105]:
      - generic [ref=e106]:
        - heading "WHAT IS SOFTWARE TESTING?" [level=5] [ref=e107]
        - paragraph [ref=e108]: Programming testing preparing with Testing Baba gives a broad inclusion of various high level programming testing ideas and their execution in testing ongoing activities. The preparation offers involved insight with various ordinarily utilized testing apparatuses like QTP, HP QC, Burden Sprinter, and so forth.
        - paragraph [ref=e109]: With elite framework and a unique group of experienced personnel, we give the best programming testing preparing in Noida. The course centers around the "Information by Examinations" procedure to guarantee that the understudies are really ready to carry out their product testing information on constant testing activities and tweaks.
        - paragraph [ref=e110]: After consummation of the product testing instructional class at Testing Baba, the understudies are granted a worldwide Endorsement which is perceived as well as acknowledged in India as well as in far off nations. It is the best programming testing preparing establishment in Delhi NCR. Our industry-focused curriculum adheres to international standards to ensure that our students are prepared for employment not only in India but also abroad.
      - heading "OUR EXPERTISE IN SOFTWARE TESTING TRAINING" [level=5] [ref=e111]
      - paragraph [ref=e112]: Our product testing preparing establishment in Noida with over 13 years of involvement with the business is one of the main organization which offers worldwide affirmation. Our immense involvement with the business permits us to comprehend the requests of present day IT organizations concerning the necessities of programming analyzers.
      - paragraph [ref=e113]: We assume a fundamental part in overcoming any barrier between the prerequisites of present day IT industry and the educational plan of instructive foundations to furnish our understudies with the best proficient open door. Aside from Noida, our product testing courses are additionally accessible in Roorkee, Dehradun, and Lucknow. Furthermore, other than Indians,
    - generic [ref=e115]:
      - generic [ref=e117]:
        - heading "The domains covered in our software testing training courses in Noida are-" [level=5] [ref=e118]
        - list [ref=e120]:
          - listitem [ref=e121]: Manual Testing
          - listitem [ref=e122]: Automated Testing
          - listitem [ref=e123]: Database Testing
          - listitem [ref=e124]: API Testing
          - listitem [ref=e125]: Mobile Testing
      - generic [ref=e127]:
        - heading "100% PLACEMENT GUARANTEE" [level=5] [ref=e128]
        - paragraph [ref=e129]: At Testing Baba, we not only offer our students world-class instruction but also a placement guarantee of one hundred percent. Besides, we likewise offer summer and professional preparation through live worldwide undertakings which gives our understudies the chance to work with experienced experts who are as of now a piece of the IT business. It is the best programming testing preparing in Delhi NCR. We put forth every conceivable attempt to ensure that our understudies are good to go for the situation when they finish their best programming testing preparing in Delhi NCR.
  - generic [ref=e135]:
    - heading "What are the benefits of doing a Software Testing course?" [level=5] [ref=e136]
    - list [ref=e138]:
      - listitem [ref=e139]: You will get better knowledge of programming and how to implement it for actual development requirements in the industrial projects and applications.
      - listitem [ref=e140]: Enhanced knowledge on the web development framework. Using this framework, you can develop dynamic websites swiftly.
      - listitem [ref=e141]: You will learn how to design, develop, test, support and deploy desktop, custom web, and mobile applications.
      - listitem [ref=e142]: Design and improve testing and maintenance activities and procedures.
      - listitem [ref=e143]: Design, implement and develop important applications in a Software Testing environment.
      - listitem [ref=e144]: Increased chances of working in leading software companies like Infosys, Wipro, Amazon, TCS, IBM and many more.
  - generic [ref=e149]:
    - generic [ref=e155]:
      - heading "MODULE-1. MANUAL TESTING" [level=5] [ref=e157]
      - generic [ref=e158]:
        - generic [ref=e159]:
          - heading "INTRODUCTION " [level=2] [ref=e160]:
            - button "INTRODUCTION " [ref=e161] [cursor=pointer]
          - generic "INTRODUCTION " [ref=e162]:
            - list [ref=e164]:
              - listitem [ref=e165]: Introduction to Software Engineering
              - listitem [ref=e166]: Importance of Software Testing
              - listitem [ref=e167]: Define Software, Quality, Testing
              - listitem [ref=e168]: Seven Principles of Software testing
              - listitem [ref=e169]: Terms used in SQT (Defect, Error, Bug, Failure, Fault, etc…)
              - listitem [ref=e170]: Software Development Life Cycle
        - heading "MODELS OF SOFTWARE ENGINEERING " [level=2] [ref=e172]:
          - button "MODELS OF SOFTWARE ENGINEERING " [ref=e173] [cursor=pointer]
        - heading "AGILE METHODOLOGY " [level=2] [ref=e175]:
          - button "AGILE METHODOLOGY " [expanded] [ref=e176] [cursor=pointer]
        - heading "FUNDAMENTALS OF TESTING " [level=2] [ref=e178]:
          - button "FUNDAMENTALS OF TESTING " [expanded] [ref=e179] [cursor=pointer]
        - heading "TESTING METHODOLOGIES " [level=2] [ref=e181]:
          - button "TESTING METHODOLOGIES " [expanded] [ref=e182] [cursor=pointer]
        - heading "TESTING LEVELS " [level=2] [ref=e184]:
          - button "TESTING LEVELS " [expanded] [ref=e185] [cursor=pointer]
        - heading "TYPES OF TESTING " [level=2] [ref=e187]:
          - button "TYPES OF TESTING " [expanded] [ref=e188] [cursor=pointer]
        - heading "TEST MANAGEMENT " [level=2] [ref=e190]:
          - button "TEST MANAGEMENT " [expanded] [ref=e191] [cursor=pointer]
        - heading "QUALITY ASSURANCE AND QUALITY CONTROL " [level=2] [ref=e193]:
          - button "QUALITY ASSURANCE AND QUALITY CONTROL " [expanded] [ref=e194] [cursor=pointer]
        - heading "API TRAINING " [level=2] [ref=e196]:
          - button "API TRAINING " [expanded] [ref=e197] [cursor=pointer]
        - heading "LIVE PROJECT " [level=2] [ref=e199]:
          - button "LIVE PROJECT " [expanded] [ref=e200] [cursor=pointer]
        - 'heading "MODULE-2: AUTOMATION TESTING (QUICK TEST PROFESSIONAL)" [level=2] [ref=e202]'
        - 'heading "MODULE-2: AUTOMATION TESTING (QUICK TEST PROFESSIONAL) " [level=2] [ref=e204]':
          - 'button "MODULE-2: AUTOMATION TESTING (QUICK TEST PROFESSIONAL) " [expanded] [ref=e205] [cursor=pointer]'
        - heading "NORMAL, ANALOG & LOW LEVEL " [level=2] [ref=e207]:
          - button "NORMAL, ANALOG & LOW LEVEL " [expanded] [ref=e208] [cursor=pointer]
        - heading "PARAMETERIZATION " [level=2] [ref=e210]:
          - button "PARAMETERIZATION " [expanded] [ref=e211] [cursor=pointer]
        - heading "OUTPUT VALUES " [level=2] [ref=e213]:
          - button "OUTPUT VALUES " [expanded] [ref=e214] [cursor=pointer]
        - heading "RECOVERY SCENARIO MANAGER " [level=2] [ref=e216]:
          - button "RECOVERY SCENARIO MANAGER " [expanded] [ref=e217] [cursor=pointer]
        - heading "ACTIONS " [level=2] [ref=e219]:
          - button "ACTIONS " [expanded] [ref=e220] [cursor=pointer]
        - heading "CALL TO WIN RUNNER " [level=2] [ref=e222]:
          - button "CALL TO WIN RUNNER " [expanded] [ref=e223] [cursor=pointer]
        - heading "DEFECT TRACKING TOOL " [level=2] [ref=e225]:
          - button "DEFECT TRACKING TOOL " [expanded] [ref=e226] [cursor=pointer]
        - heading "PERFORMANCE TESTING TOOL (LOAD RUNNER) " [level=2] [ref=e228]:
          - button "PERFORMANCE TESTING TOOL (LOAD RUNNER) " [expanded] [ref=e229] [cursor=pointer]
        - 'heading "MODULE-3: DATABASE TESTING" [level=2] [ref=e231]'
        - heading "INTRODUCTION " [level=2] [ref=e233]:
          - button "INTRODUCTION " [expanded] [ref=e234] [cursor=pointer]
        - heading "BASIC SQL " [level=2] [ref=e236]:
          - button "BASIC SQL " [expanded] [ref=e237] [cursor=pointer]
        - heading "JOINS " [level=2] [ref=e239]:
          - button "JOINS " [expanded] [ref=e240] [cursor=pointer]
        - 'heading "OPERATORS : (DATA USING GROUP FUNCTION) " [level=2] [ref=e242]':
          - 'button "OPERATORS : (DATA USING GROUP FUNCTION) " [expanded] [ref=e243] [cursor=pointer]'
        - heading "CONSTRAINTS & VIEW " [level=2] [ref=e245]:
          - button "CONSTRAINTS & VIEW " [expanded] [ref=e246] [cursor=pointer]
    - generic [ref=e249]:
      - heading "A FEW THINGS YOU’LL LOVE!" [level=2] [ref=e250]
      - paragraph [ref=e251]: At Testing Baba, our approach to teaching is distinctive and aimed at enhancing our students' knowledge uniquely. We take pride in the diverse expertise of our skilled trainers, each offering a different yet enriching perspective. Our commitment is to significantly contribute to the growth of our students by providing them with a comprehensive understanding of their chosen field.
      - list [ref=e255]:
        - listitem [ref=e256]: Accredited Training Partner
        - listitem [ref=e257]: Certified Training Partner
        - listitem [ref=e258]: Diversified Training Modules
        - listitem [ref=e259]: Tailored Courses
        - listitem [ref=e260]: Round-the-Clock Learning Access
        - listitem [ref=e261]: Weekly Assessment
        - listitem [ref=e262]: Placement Facilitation
  - generic [ref=e266]:
    - generic [ref=e269]:
      - heading "Software Testing" [level=3] [ref=e272]
      - heading "Manual Testing" [level=3] [ref=e275]
      - heading "Agile Methodology" [level=3] [ref=e278]
      - heading "Jira's best practices" [level=3] [ref=e281]
      - heading "Core Java" [level=3] [ref=e284]
      - heading "OOPS Concepts" [level=3] [ref=e287]
    - generic [ref=e290]:
      - heading "WHO CAN DO THIS COURSE" [level=3] [ref=e291]
      - list [ref=e295]:
        - listitem [ref=e296]: Freshers
        - listitem [ref=e297]: Students
        - listitem [ref=e298]: Bachelors & Graduates
        - listitem [ref=e299]: Any Professional Person
  - generic [ref=e306]:
    - heading "Course Highlights and Why Software Testing Course in Noida at Testing Baba?" [level=5] [ref=e307]
    - list [ref=e311]:
      - listitem [ref=e312]: The Software Testing Course Modules are Expertly crafted by the Industry Leaders of the Testing domain
      - listitem [ref=e313]: Software Testing Course in Noida & Delhi/NCR The Software Testing Course wares are designed in the manner to cater to the requirements of global industry norms of the Software testing
      - listitem [ref=e314]: Software Testing Course in Noida & Delhi/NCR The Software Testing Trainers at Testing Baba are Experienced & Hand-picked professionals from the Software Testing industry
      - listitem [ref=e315]: Software Testing Course in Noida & Delhi/NCR The Software Testing Course makes the learner get proficient with the Stages and the life cycle of the Software Testing process
      - listitem [ref=e316]: Software Testing Course in Noida & Delhi/NCR Know the difference between Functional and Non-Functional Testing
      - listitem [ref=e317]: Software Testing Course in Noida & Delhi/NCR Comprehensive knowledge of different levels of testing namely - Integration, Unity, System, Smoke, System, Interface, Acceptance, and Regression Testing
      - listitem [ref=e318]: Software Testing Course in Noida & Delhi/NCR Get Acquainted with the White Box and Black Box Testing Techniques
      - listitem [ref=e319]: Software Testing Course in Noida & Delhi/NCR In-depth knowledge of the Functional and Non-Functional testing
      - listitem [ref=e320]: Software Testing Course in Noida & Delhi/NCR Have the caliber to write the test plans and create different test cases
      - listitem [ref=e321]: Software Testing Course in Noida & Delhi/NCR Getting to know about the Software Testing tools namely Selenium and its features
      - listitem [ref=e322]: Software Testing Course in Noida & Delhi/NCR Know-how to Create a Defect Report to give an overall understanding of the testing done and provide transparency to the users, colleagues, and supervisors
      - listitem [ref=e323]: Software Testing Course in Noida & Delhi/NCR The Software Testing Trainers at Testing Baba incorporate all the students of the Testing Course with mandatory professional skills
    - link "Free Demo Class" [ref=e325] [cursor=pointer]:
      - /url: tel:+917983003640
      - text: Free Demo Class
      - generic [ref=e326]: 
  - generic [ref=e328]:
    - generic [ref=e329]:
      - generic [ref=e331]:
        - link "Image" [ref=e332] [cursor=pointer]:
          - /url: .
          - img "Image" [ref=e333]
        - paragraph [ref=e334]: Testing BaBa is your gateway to mastering the art of software testing. Nestled in the heart of educational excellence, this coaching center stands as a beacon for aspiring software testers seeking expertise in the realm of quality assurance.
      - generic [ref=e336]:
        - heading "Quick Link" [level=3] [ref=e337]
        - list [ref=e339]:
          - listitem [ref=e340]:
            - link "Home" [ref=e341] [cursor=pointer]:
              - /url: index.php
              - text: Home
          - listitem [ref=e342]:
            - link "About Us" [ref=e343] [cursor=pointer]:
              - /url: about-us.php
              - text: About Us
          - listitem [ref=e344]:
            - link "Placement" [ref=e345] [cursor=pointer]:
              - /url: placement-cell.php
              - text: Placement
          - listitem [ref=e346]:
            - link "Sitemap" [ref=e347] [cursor=pointer]:
              - /url: sitemap.php
              - text: Sitemap
          - listitem [ref=e348]:
            - link "Contact Us" [ref=e349] [cursor=pointer]:
              - /url: contact-us.php
              - text: Contact Us
          - listitem [ref=e350]:
            - link "Privacy Policy" [ref=e351] [cursor=pointer]:
              - /url: privacy-policy.php
              - text: Privacy Policy
          - listitem [ref=e352]:
            - link "Terms & Conditions" [ref=e353] [cursor=pointer]:
              - /url: terms-conditions.php
              - text: Terms & Conditions
      - generic [ref=e355]:
        - heading "Our Courses" [level=3] [ref=e356]
        - list [ref=e358]:
          - listitem [ref=e359]:
            - link "Software Testing" [ref=e360] [cursor=pointer]:
              - /url: software-testing.php
              - text: Software Testing
          - listitem [ref=e361]:
            - link "Automation Testing" [ref=e362] [cursor=pointer]:
              - /url: automation-testing.php
              - text: Automation Testing
          - listitem [ref=e363]:
            - link "Development- Java" [ref=e364] [cursor=pointer]:
              - /url: development-java.php
              - text: Development- Java
          - listitem [ref=e365]:
            - link "Mobile Testing" [ref=e366] [cursor=pointer]:
              - /url: mobile-testing.php
              - text: Mobile Testing
      - generic [ref=e368]:
        - heading "Contact Us" [level=3] [ref=e369]
        - list [ref=e371]:
          - listitem [ref=e372]:
            - paragraph [ref=e373]:
              - generic [ref=e374]: 
              - text: A-143, A Block, Sector 63, Noida, Uttar Pradesh 201309
          - listitem [ref=e375]:
            - link " info@testingbaba.com" [ref=e376] [cursor=pointer]:
              - /url: mailto:info@testingbaba.com
              - generic [ref=e377]: 
              - text: info@testingbaba.com
          - listitem [ref=e378]:
            - link " +917983003640" [ref=e379] [cursor=pointer]:
              - /url: tel:+917983003640
              - generic [ref=e380]: 
              - text: "+917983003640"
          - listitem [ref=e381]:
            - link " +918650555305" [ref=e382] [cursor=pointer]:
              - /url: tel:+918650555305
              - generic [ref=e383]: 
              - text: "+918650555305"
    - generic:
      - img "Image"
  - generic [ref=e387]:
    - list [ref=e390]:
      - listitem [ref=e391]: Follow Us On
      - listitem [ref=e392]:
        - link "" [ref=e393] [cursor=pointer]:
          - /url: https://www.facebook.com/PiyushSirWithTestingBaba
          - generic [ref=e394]: 
      - listitem [ref=e395]:
        - link "" [ref=e396] [cursor=pointer]:
          - /url: https://twitter.com/piyush_testing
          - generic [ref=e397]: 
      - listitem [ref=e398]:
        - link "" [ref=e399] [cursor=pointer]:
          - /url: https://www.instagram.com/piyushsir_with_testingbaba/
          - generic [ref=e400]: 
      - listitem [ref=e401]:
        - link "" [ref=e402] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/piyush-sharma-98256824b/
          - generic [ref=e403]: 
    - paragraph [ref=e406]:
      - text: ©Copyright 2023 by www.testingbaba.com | Manage By
      - link "Microvision Technology" [ref=e407] [cursor=pointer]:
        - /url: https://microvisiontechnology.com/
  - generic [ref=e408]:
    - link:
      - /url: tel:7983003640
    - link "" [ref=e409] [cursor=pointer]:
      - /url: https://api.whatsapp.com/send?phone=7983003640
      - generic [ref=e410]: 
    - link:
      - /url: mailto:info@testingbaba.com
```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | 
  3  | export class HomePage {
  4  | 
  5  |     page: Page;
  6  | 
  7  |     constructor(page: Page) {
  8  | 
  9  |         this.page = page;
  10 | 
  11 |     }
  12 | 
  13 |     // LOCATORS
  14 | 
  15 |     logo = () =>
  16 |         this.page.locator("a[class='navbar-brand'] img[class='main-logo']");
  17 | 
  18 |     homeMenu = () =>
  19 |         this.page.getByText('Home');
  20 | 
  21 |     courseMenu = ()=>
  22 |          this.page.getByRole('link', {
  23 |         name: 'Course'
  24 |     });
  25 |     softwareTestingOption = () =>
  26 |     this.page.locator(
  27 |         '#navbarSupportedContent'
  28 |     ).getByRole('link', {
  29 |         name: 'Software Testing'
  30 |     });
  31 |     softwareTestingHeading = () =>
  32 |     this.page.locator('h1', {
  33 |         hasText: 'Software Testing'
  34 |     });
  35 | 
  36 |     contactUsMenu = () =>
  37 |         this.page.getByRole('link', {
  38 |             name: 'Contact Us',
  39 |             exact: true
  40 |         });
  41 | 
  42 |     // ACTIONS
  43 |     async hoverOnCourseMenu() {
  44 | 
  45 |     await this.courseMenu().hover();
  46 | 
  47 |     await this.softwareTestingOption().waitFor({
  48 |         state: 'visible'
  49 |     });
  50 | 
  51 | }
  52 |     async clickSoftwareTesting() {
  53 | 
  54 |     await this.softwareTestingOption().click();
  55 | 
  56 | }    
  57 |     async openWebsite() {
  58 | 
  59 |         await this.page.goto(
  60 |             'https://www.testingbaba.com/index.php',
  61 |             {
  62 |                 waitUntil: 'domcontentloaded',
  63 |                 timeout: 60000
  64 |             }
  65 |         );
  66 | 
  67 |     }
  68 | 
  69 |     async clickContactUs() {
  70 | 
> 71 |         await this.contactUsMenu().click();
     |                                    ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Contact Us', exact: true }) resolved to 2 elements:
  72 | 
  73 |     }
  74 | 
  75 | }
```