# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home\home.spec.ts >> verify Home Page
- Location: tests\home\home.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.testingbaba.com/index.php", waiting until "domcontentloaded"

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
    - generic [ref=e41]:
      - generic [ref=e42]:
        - heading "Welcome to Testing Baba" [level=3] [ref=e43]
        - heading "Best Software Testing Training Institute in Delhi NCR" [level=5] [ref=e44]
        - paragraph [ref=e45]: Testing BaBa is your gateway to mastering the art of software testing. Nestled in the heart of educational excellence, this coaching center stands as a beacon for aspiring software testers seeking expertise in the realm of quality assurance.
      - list [ref=e47]:
        - listitem [ref=e48]:
          - generic [ref=e49]: 
          - text: SOFTWARE QUALITY TESTING IN NOIDA
        - listitem [ref=e50]:
          - generic [ref=e51]: 
          - text: AUTOMATION TESTING IN DELHI NCR
        - listitem [ref=e52]:
          - generic [ref=e53]: 
          - text: MANUAL TESTING IN NOIDA
      - generic [ref=e55]:
        - list [ref=e57]:
          - listitem [ref=e58]:
            - generic [ref=e59]: 
            - paragraph [ref=e60]: Top-Notch Faculty
          - listitem [ref=e61]:
            - generic [ref=e62]: 
            - paragraph [ref=e63]: Exhaustive Course Curriculum
        - list [ref=e65]:
          - listitem [ref=e66]:
            - generic [ref=e67]: 
            - paragraph [ref=e68]: Real-life Projects
          - listitem [ref=e69]:
            - generic [ref=e70]: 
            - paragraph [ref=e71]: Guaranteed Job Interviews
      - generic [ref=e73]:
        - generic [ref=e75]:
          - heading "00 +" [level=1] [ref=e76]
          - paragraph [ref=e77]: Years Of Experience
        - generic [ref=e79]:
          - heading "00 +" [level=1] [ref=e80]:
            - text: "00"
            - text: +
          - paragraph [ref=e81]: Global Students
        - generic [ref=e83]:
          - heading "00 +" [level=1] [ref=e84]
          - paragraph [ref=e85]: Placement
      - link "Free Demo Class" [ref=e86] [cursor=pointer]:
        - /url: tel:+917983003640
        - text: Free Demo Class
        - generic [ref=e87]: 
    - generic [ref=e89]:
      - heading "Quick Enquiry" [level=3] [ref=e90]
      - generic [ref=e92]:
        - textbox "Full name" [ref=e95]
        - textbox "Active Email" [ref=e98]
        - textbox "Mobile No" [ref=e101]
        - textbox "Qualification" [ref=e104]
        - generic [ref=e105]:
          - generic [ref=e107]:
            - textbox [disabled]: U 5 b F Y
            - button "" [ref=e108] [cursor=pointer]:
              - generic [ref=e109]: 
          - textbox "Enter captcha" [ref=e112]
        - generic:
          - button "Send Request"
  - generic [ref=e116]:
    - heading "Our Courses" [level=2] [ref=e117]
    - paragraph [ref=e118]: Prepare to launch your career with us. We at Testing Baba provide Testing & Development Training
  - generic [ref=e124]:
    - heading "About Us" [level=2] [ref=e125]
    - paragraph [ref=e126]: Unleash your boundless potential through the impactful power of cutting-edge education. Embrace the learning opportunities of today to sculpt a future teeming with empowerment. Your mindset is the celestial navigator that determines your altitude. The investment in knowledge serves as a safeguard against the excessive expenses of ignorance. True education is a living entity, thriving in adaptability and the perpetual evolution of skills, ensuring an unwavering preparedness for the perpetually shifting and dynamic technological landscape that tomorrow unveils.
    - paragraph [ref=e127]: Unleashing potential through cutting-edge education. Embrace the present learning for an empowered future. Your mindset defines your altitude. Invest in knowledge to evade ignorance's cost. True education lies in adaptability and the art of constant evolution, ensuring readiness for tomorrow's dynamic technological landscape.
    - generic [ref=e129]:
      - link "Start your application" [ref=e132] [cursor=pointer]:
        - /url: "#"
        - text: Start your application
        - generic [ref=e133]: 
      - generic [ref=e135]:
        - heading "2016" [level=1] [ref=e136]
        - paragraph [ref=e137]: Since
  - generic [ref=e141]:
    - heading "Core values" [level=2] [ref=e143]
    - generic [ref=e144]:
      - generic [ref=e146]:
        - img "Image" [ref=e148]
        - generic [ref=e149]:
          - heading "Top-Notch Faculty" [level=3] [ref=e150]
          - paragraph [ref=e151]: Trainers at Testing Baba are passionate about training, and carry 12+ years of industry experience.
      - generic [ref=e153]:
        - img "Image" [ref=e155]
        - generic [ref=e156]:
          - heading "Exhaustive Course Curriculum" [level=3] [ref=e157]
          - paragraph [ref=e158]: Our industry-relevant course curriculum is tailored to provide practical exposure with the theory.
      - generic [ref=e160]:
        - img "Image" [ref=e162]
        - generic [ref=e163]:
          - heading "Real-life Projects" [level=3] [ref=e164]
          - paragraph [ref=e165]: Learners will work on real-life test case scenarios from various domains to get application knowledge.
      - generic [ref=e167]:
        - img "Image" [ref=e169]
        - generic [ref=e170]:
          - heading "Guaranteed Job Interviews" [level=3] [ref=e171]
          - paragraph [ref=e172]: Participants in the placement pool will get guaranteed job interviews across our 2000+ partner companies.
  - generic [ref=e175]:
    - generic [ref=e178]:
      - generic [ref=e180]: 
      - link "Corporate Training" [ref=e181] [cursor=pointer]:
        - /url: "#"
        - heading "Corporate Training" [level=3] [ref=e182]
    - generic [ref=e185]:
      - generic [ref=e187]: 
      - link "Fresher Training" [ref=e188] [cursor=pointer]:
        - /url: "#"
        - heading "Fresher Training" [level=3] [ref=e189]
    - generic [ref=e192]:
      - generic [ref=e194]: 
      - link "Industrial Training" [ref=e195] [cursor=pointer]:
        - /url: "#"
        - heading "Industrial Training" [level=3] [ref=e196]
    - generic [ref=e199]:
      - generic [ref=e201]: 
      - link "Development Training" [ref=e202] [cursor=pointer]:
        - /url: "#"
        - heading "Development Training" [level=3] [ref=e203]
  - generic [ref=e205]:
    - generic [ref=e206]:
      - heading "Our Placements" [level=2] [ref=e207]
      - paragraph [ref=e208]: Prepare to launch your career with us. We at Testing Baba provide Testing & Development Training
    - heading "Top Placements" [level=2] [ref=e210]
    - generic [ref=e211]:
      - img "Image" [ref=e214]
      - img "Image" [ref=e217]
      - img "Image" [ref=e220]
  - heading "Our Placements companies" [level=4] [ref=e226]
  - generic [ref=e241]:
    - generic [ref=e242]:
      - generic [ref=e244]:
        - link "Image" [ref=e245] [cursor=pointer]:
          - /url: .
          - img "Image" [ref=e246]
        - paragraph [ref=e247]: Testing BaBa is your gateway to mastering the art of software testing. Nestled in the heart of educational excellence, this coaching center stands as a beacon for aspiring software testers seeking expertise in the realm of quality assurance.
      - generic [ref=e249]:
        - heading "Quick Link" [level=3] [ref=e250]
        - list [ref=e252]:
          - listitem [ref=e253]:
            - link " Home" [ref=e254] [cursor=pointer]:
              - /url: index.php
              - generic [ref=e255]: 
              - text: Home
          - listitem [ref=e256]:
            - link " About Us" [ref=e257] [cursor=pointer]:
              - /url: about-us.php
              - generic [ref=e258]: 
              - text: About Us
          - listitem [ref=e259]:
            - link " Placement" [ref=e260] [cursor=pointer]:
              - /url: placement-cell.php
              - generic [ref=e261]: 
              - text: Placement
          - listitem [ref=e262]:
            - link " Sitemap" [ref=e263] [cursor=pointer]:
              - /url: sitemap.php
              - generic [ref=e264]: 
              - text: Sitemap
          - listitem [ref=e265]:
            - link " Contact Us" [ref=e266] [cursor=pointer]:
              - /url: contact-us.php
              - generic [ref=e267]: 
              - text: Contact Us
          - listitem [ref=e268]:
            - link " Privacy Policy" [ref=e269] [cursor=pointer]:
              - /url: privacy-policy.php
              - generic [ref=e270]: 
              - text: Privacy Policy
          - listitem [ref=e271]:
            - link " Terms & Conditions" [ref=e272] [cursor=pointer]:
              - /url: terms-conditions.php
              - generic [ref=e273]: 
              - text: Terms & Conditions
      - generic [ref=e275]:
        - heading "Our Courses" [level=3] [ref=e276]
        - list [ref=e278]:
          - listitem [ref=e279]:
            - link " Software Testing" [ref=e280] [cursor=pointer]:
              - /url: software-testing.php
              - generic [ref=e281]: 
              - text: Software Testing
          - listitem [ref=e282]:
            - link " Automation Testing" [ref=e283] [cursor=pointer]:
              - /url: automation-testing.php
              - generic [ref=e284]: 
              - text: Automation Testing
          - listitem [ref=e285]:
            - link " Development- Java" [ref=e286] [cursor=pointer]:
              - /url: development-java.php
              - generic [ref=e287]: 
              - text: Development- Java
          - listitem [ref=e288]:
            - link " Mobile Testing" [ref=e289] [cursor=pointer]:
              - /url: mobile-testing.php
              - generic [ref=e290]: 
              - text: Mobile Testing
      - generic [ref=e292]:
        - heading "Contact Us" [level=3] [ref=e293]
        - list [ref=e295]:
          - listitem [ref=e296]:
            - paragraph [ref=e297]:
              - generic [ref=e298]: 
              - text: A-143, A Block, Sector 63, Noida, Uttar Pradesh 201309
          - listitem [ref=e299]:
            - link " info@testingbaba.com" [ref=e300] [cursor=pointer]:
              - /url: mailto:info@testingbaba.com
              - generic [ref=e301]: 
              - text: info@testingbaba.com
          - listitem [ref=e302]:
            - link " +917983003640" [ref=e303] [cursor=pointer]:
              - /url: tel:+917983003640
              - generic [ref=e304]: 
              - text: "+917983003640"
          - listitem [ref=e305]:
            - link " +918650555305" [ref=e306] [cursor=pointer]:
              - /url: tel:+918650555305
              - generic [ref=e307]: 
              - text: "+918650555305"
    - generic:
      - img "Image"
  - generic [ref=e311]:
    - list [ref=e314]:
      - listitem [ref=e315]: Follow Us On
      - listitem [ref=e316]:
        - link "" [ref=e317] [cursor=pointer]:
          - /url: https://www.facebook.com/PiyushSirWithTestingBaba
          - generic [ref=e318]: 
      - listitem [ref=e319]:
        - link "" [ref=e320] [cursor=pointer]:
          - /url: https://twitter.com/piyush_testing
          - generic [ref=e321]: 
      - listitem [ref=e322]:
        - link "" [ref=e323] [cursor=pointer]:
          - /url: https://www.instagram.com/piyushsir_with_testingbaba/
          - generic [ref=e324]: 
      - listitem [ref=e325]:
        - link "" [ref=e326] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/piyush-sharma-98256824b/
          - generic [ref=e327]: 
    - paragraph [ref=e330]:
      - text: ©Copyright 2023 by www.testingbaba.com | Manage By
      - link "Microvision Technology" [ref=e331] [cursor=pointer]:
        - /url: https://microvisiontechnology.com/
  - generic [ref=e332]:
    - link "" [ref=e333] [cursor=pointer]:
      - /url: tel:7983003640
      - generic [ref=e335]: 
    - link "" [ref=e336] [cursor=pointer]:
      - /url: https://api.whatsapp.com/send?phone=7983003640
      - generic [ref=e337]: 
    - link "" [ref=e338] [cursor=pointer]:
      - /url: mailto:info@testingbaba.com
      - generic [ref=e340]: 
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
  21 |     contactUsMenu = () =>
  22 |         this.page.getByRole('link', {
  23 |             name: 'Contact Us',
  24 |             exact: true
  25 |         });
  26 | 
  27 |     // ACTIONS
  28 | 
  29 |     async openWebsite() {
  30 | 
> 31 |         await this.page.goto(
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  32 |             'https://www.testingbaba.com/index.php',
  33 |             {
  34 |                 waitUntil: 'domcontentloaded',
  35 |                 timeout: 60000
  36 |             }
  37 |         );
  38 | 
  39 |     }
  40 | 
  41 |     async clickContactUs() {
  42 | 
  43 |         await this.contactUsMenu().click();
  44 | 
  45 |     }
  46 | 
  47 | }
```