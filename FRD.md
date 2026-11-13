# Functional Requirements Document (FRD)
## Symbraz Global Limited — Official Corporate Website

- **Document Version:** 1.0.0
- **Status:** Approved for Development Reference
- **Company:** Symbraz Global Limited
- **Official Domain:** https://symbraz.com
- **Document Date:** November 2026

---

## 1. Project Overview and Purpose

### 1.1 Overview
Symbraz Global Limited is a technology and capacity development company committed to equipping individuals and organisations with the knowledge, skills, and digital capabilities required to thrive in an increasingly digital world.

### 1.2 Purpose of the Website
The primary purpose of the website is to establish an authoritative, modern, professional digital presence that:
1. Introduces Symbraz Global Limited, its core mission, vision, values, and operating philosophy.
2. Showcases the company’s core service offerings and consulting capabilities.
3. Promotes structured, paid technology training programmes across emerging and high-demand domains.
4. Generates inbound corporate training inquiries from private companies, government bodies, and NGOs.
5. Directs prospective mentors to the official Mentor Application process.
6. Directs interested training participants to the official training registration workflow.
7. Facilitates partnerships and general enquiries via structured contact channels.
8. Provides a Coming Soon placeholder for Symbraz Orbit (the company's upcoming product) and an appropriate Coming Soon state for the Symbraz Global Foundation (the non-profit arm).

### 1.3 Key Operating Constraints
- The website is strictly an informational, promotional, and lead-generation platform at this phase.
- **Explicit Exclusions:** The website does **not** include an integrated Learning Management System (LMS), direct credit card or on-site payment gateway, user login/accounts, or complex student/admin dashboards.

---

## 2. Business Goals and Target Audience

### 2.1 Business Goals
- **Institutional Credibility:** Position Symbraz Global as a trusted technology education and capacity development firm.
- **Conversion-Driven Inquiries:** Drive qualified inbound leads for corporate training contracts and institutional partnerships.
- **Student Enrollment Acquisition:** Funnel prospective learners into active technology training cohorts.
- **Talent & Mentor Network Expansion:** Channel experienced industry leaders and practitioners into the Symbraz Mentor Network.
- **Brand Positioning:** Establish high recall for Symbraz Global’s corporate identity, core tagline, and supporting messages.

### 2.2 Target Audience

| Audience Segment | Profile & Needs | Primary User Journey |
| :--- | :--- | :--- |
| **Individual Learners & Tech Enthusiasts** | Students, career switchers, and working professionals seeking practical, job-ready digital capabilities. | Home &rarr; Technology Training &rarr; Programme Details &rarr; External Registration (KoboToolbox) |
| **Corporate Organizations & HR Executives** | Private enterprises, startups, and public bodies seeking customized digital upskilling and workforce transformation. | Home &rarr; Corporate Training &rarr; Delivery Models &rarr; Corporate Enquiry Form |
| **Industry Professionals & Potential Mentors** | Experienced practitioners wishing to give back, expand networks, and guide emerging talent. | Home &rarr; Become a Mentor &rarr; Application Overview &rarr; External Google Form |
| **Institutional & Strategic Partners** | Universities, development agencies, NGOs, and tech vendors seeking joint training initiatives. | Home &rarr; Strategic Partnerships &rarr; Contact / Partnership Form |
| **Prospective Employees & Fellows** | Tech instructors, content creators, researchers, and operational staff. | Home &rarr; Careers &rarr; Opportunities &rarr; Application Instructions |

---

## 3. Brand Identity, Colours and Typography Direction

### 3.1 Brand Identity
- **Company Name:** Symbraz Global Limited
- **Official Website:** https://symbraz.com
- **Official Tagline:** *Sustainable Global Partnership.*
- **Supporting / Brand Message:** *Systems. Scale. Sustainability.*
- **Learning Approach Motto:** *Learn. Apply. Grow.*
- **Central Brand Narrative:** *Symbraz Global develops digital capabilities through practical technology education, corporate training and professional collaboration.*

### 3.2 Official Brand Colours

| Colour Name | Hex Code | RGB | Role / Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand Orange** | `#F66207` | `rgb(246, 98, 7)` | Primary call-to-action buttons, active states, key highlight accents, focus badges |
| **Primary Brand Blue** | `#0A117B` | `rgb(10, 17, 123)` | Dominant brand headings, hero backgrounds, corporate container fills, footer base |
| **Pure White** | `#FFFFFF` | `rgb(255, 255, 255)` | Page canvas, card backgrounds, inverted text on brand fills |
| **Dark Neutral (Slate)** | `#0F172A` | `rgb(15, 23, 42)` | High-contrast body typography and dark section headings |
| **Muted Neutral (Slate)** | `#475569` | `rgb(71, 85, 105)` | Secondary body text, descriptive subheadings, metadata |
| **Light Surface (Slate)** | `#F8FAFC` | `rgb(248, 250, 252)` | Alternating section backgrounds, card surfaces |
| **Border Neutral (Slate)** | `#E2E8F0` | `rgb(226, 232, 240)` | Structural dividing lines, card borders, form input outlines |

### 3.3 Typography Direction
- **Headings Font Family:** Modern, clean, authoritative geometric sans-serif (e.g., *Plus Jakarta Sans* or *Outfit*).
  - High-impact weights: SemiBold (600), Bold (700), ExtraBold (800).
- **Body & Form Font Family:** Highly legible humanist/neutral sans-serif (e.g., *Inter*).
  - Weights: Regular (400), Medium (500).
- **Hierarchy Standard:**
  - H1 (Hero Title): 44px–56px, line-height 1.15
  - H2 (Section Title): 32px–38px, line-height 1.25
  - H3 (Card / Block Heading): 20px–24px, line-height 1.35
  - H4 / Subtitles: 16px–18px, line-height 1.4
  - Body Text: 16px, line-height 1.6
  - Small / Captions / Badges: 12px–14px, line-height 1.5

---

## 4. Website Design Principles

1. **Clean, Corporate & Professional:** Modern enterprise aesthetic suitable for engaging corporate executives, public officials, and international partners. Avoid excessive flashy decorations or clutter.
2. **Clear Information Hierarchy:** Generous white space, distinct visual rhythm, legible typography, and structured content cards.
3. **Frictionless Conversion:** Clear, contextual Call-to-Action (CTA) buttons strategically positioned across all user journeys.
4. **Mobile-First Responsiveness:** Seamless layouts adapted for 320px mobile screens up to 4K ultra-wide monitors.
5. **Brand Integrity:** Consistent usage of official brand colours (`#F66207` Orange and `#0A117B` Blue) across components.
6. **Local Asset Hosting:** All images, icons, and fonts must be hosted locally within the project assets—no external hotlinking of images.
7. **Accessibility First:** High contrast ratios complying with WCAG 2.1 AA, descriptive alt texts, and accessible focus outlines.

---

## 5. Complete Sitemap and Page Descriptions

```
symbraz.com
├── / (1. Home)
├── /about (2. About Us)
├── /services (3. Services Overview)
├── /training (4. Technology Training)
├── /corporate (5. Corporate Training)
├── /mentors (6. Become a Mentor)
├── /partnerships (7. Strategic Partnerships)
├── /orbit (8. Symbraz Orbit - Coming Soon)
├── /foundation (Symbraz Global Foundation - Coming Soon state)
├── /insights (9. Insights & News)
│   └── /insights/[slug] (Article Detail Template)
├── /careers (10. Careers)
├── /contact (11. Contact Us)
├── /privacy (13. Privacy Policy)
├── /terms (14. Terms of Use)
└── /cookies (15. Cookie Policy)
```

### Page Breakdown:
- **1. Home (`/`):** Comprehensive flagship landing page presenting the core identity, service pillars, technology tracks, learning approach, and conversion funnels.
- **2. About Us (`/about`):** Detailed narrative of company background, Mission, Vision, 6 Core Values, and Operating Philosophy.
- **3. Services (`/services`):** Deep dive into the 5 core capability pillars.
- **4. Technology Training (`/training`):** Complete catalogue of practical tech training tracks, programme structure details, and external KoboToolbox registration link.
- **5. Corporate Training (`/corporate`):** Tailored offerings for organizations, delivery formats, 4-step engagement process, and corporate enquiry mechanism.
- **6. Become a Mentor (`/mentors`):** Value proposition for mentors, focus areas, and direct link to the official Google Form application.
- **7. Partnerships (`/partnerships`):** 6 strategic collaboration models and institutional enquiry channel.
- **8. Symbraz Orbit (`/orbit`):** Dedicated "Coming Soon" teaser page for the upcoming digital product line.
- **Symbraz Global Foundation (`/foundation` or Dedicated Header/Footer Link):** Dedicated "Coming Soon" state clearly indicating that the nonprofit Foundation website is in development.
- **9. Insights & News (`/insights`):** Educational articles, industry analysis, company updates, and newsletter subscription.
- **10. Careers (`/careers`):** Career paths, employment categories, culture, and application guidelines.
- **11. Contact Us (`/contact`):** Full company physical address, telephone, WhatsApp, official email, and structured contact form.
- **12. Footer:** Global site-wide footer with quick links, social media, and legal disclosures.
- **13. Privacy Policy (`/privacy`):** Official legal privacy guidelines.
- **14. Terms of Use (`/terms`):** Terms governing website usage and disclaimers.
- **15. Cookie Policy (`/cookies`):** Disclosures on cookie usage and preferences.

---

## 6. Navigation and Footer Requirements

### 6.1 Global Header Navigation
- **Logo:** Official Symbraz Global logo on the left, linking to `/`. Must maintain original proportions without distortion.
- **Primary Desktop Links:**
  - Home (`/`)
  - About Us (`/about`)
  - Services (`/services`)
  - Training (`/training`)
  - Corporate (`/corporate`)
  - Mentors (`/mentors`)
  - Partnerships (`/partnerships`)
  - Insights (`/insights`)
  - Contact (`/contact`)
- **Secondary / Teaser Link:**
  - Foundation (Linking to `/foundation` or opening a "Coming Soon" modal).
- **Header Action CTA:** Primary button styled in `#F66207` Orange labeled `Explore Training` (linking to `/training`).
- **Mobile Responsive Drawer:**
  - Hamburger trigger on screens `< 1024px`.
  - Accessible slide-out or full-screen menu with all navigation links, social media shortcuts, and direct WhatsApp contact link.

### 6.2 Global Footer Requirements
- **Brand Column:**
  - Symbraz Global Limited logo.
  - Tagline: *Sustainable Global Partnership.*
  - Supporting Motto: *Systems. Scale. Sustainability.*
  - Short summary: *"Symbraz Global provides practical technology training and corporate capacity development designed to help individuals and organisations build relevant digital capabilities."*
  - Office Address: Hafsat Plaza, Constitution Road, Kaduna North, Nigeria.
  - Contact Phone & WhatsApp: `+2348122222060`.
  - Official Inquiries Email: `info@symbraz.com` (note: mailbox being activated).
- **Quick Links Column:**
  - Home (`/`)
  - About Us (`/about`)
  - Services (`/services`)
  - Technology Training (`/training`)
  - Corporate Training (`/corporate`)
  - Become a Mentor (`/mentors`)
- **Engagement & Products Column:**
  - Strategic Partnerships (`/partnerships`)
  - Symbraz Global Foundation (*Coming Soon*)
  - Symbraz Orbit (*Coming Soon*)
  - Insights & News (`/insights`)
  - Careers (`/careers`)
  - Contact Us (`/contact`)
- **Legal Column:**
  - Privacy Policy (`/privacy`)
  - Terms of Use (`/terms`)
  - Cookie Policy (`/cookies`)
- **Official Social Media Handles:**
  - **LinkedIn:** https://www.linkedin.com/company/symbraz-global/
  - **Instagram:** https://www.instagram.com/symbrazglobal/
  - **X (Twitter):** https://x.com/SymbrazGlobal
  - **Facebook:** https://www.facebook.com/profile.php?id=61594571930722
- **Copyright Statement:**
  - `Copyright © 2026 Symbraz Global Limited. All rights reserved.`

---

## 7. Homepage Sections and Content Specification

The Homepage must implement the following sequential sections:

### Section 1: Hero Section
- **Super-title / Badge:** Sustainable Global Partnership
- **Main Heading:** Building Digital Capabilities for a Changing World
- **Supporting Paragraph:** Symbraz Global provides practical technology training and corporate capacity development designed to help individuals and organisations build relevant digital capabilities. We connect people, knowledge and technology to create opportunities for professional development, organisational growth and sustainable impact.
- **CTAs:**
  - Primary (`#F66207` Orange): `Explore Our Training` &rarr; `/training`
  - Secondary (`#0A117B` Blue): `Corporate Training` &rarr; `/corporate`
  - Tertiary (Outline): `About Symbraz` &rarr; `/about`

### Section 2: Narrative Introduction
- **Section Heading:** Building Digital Capabilities for a Changing World
- **Narrative Copy:**
  - Symbraz Global is a technology and capacity development company committed to equipping individuals and organisations with the knowledge, skills and capabilities required to thrive in an increasingly digital world.
  - Through practical technology education, customised corporate training and professional collaboration, we help people develop relevant skills and enable organisations to strengthen their digital capabilities.
  - Our approach combines practical learning, industry knowledge and strategic partnerships to support meaningful professional and organisational growth.
- **CTA Button:** `Learn More About Us` &rarr; `/about`

### Section 3: What We Do (5 Core Capability Pillars)
1. **Technology Training:**
   - *Description:* We provide practical, structured technology training that helps individuals develop relevant digital skills, strengthen their technical knowledge and prepare for opportunities in the technology industry.
   - *Button:* `Explore Training` &rarr; `/training`
2. **Corporate Training:**
   - *Description:* We design and deliver customised technology and digital capacity development programmes to help organisations improve workforce capabilities and adapt to changing technological demands.
   - *Button:* `Request Corporate Training` &rarr; `/corporate`
3. **Professional Mentor Network:**
   - *Description:* We connect learners and professionals with experienced mentors who provide guidance, knowledge sharing and professional development support.
   - *Button:* `Become a Mentor` &rarr; `/mentors`
4. **Technology Solutions:**
   - *Description:* We explore and develop technology-driven solutions that address practical challenges and support improved productivity, efficiency and digital transformation.
   - *Button:* `Explore Our Work` &rarr; `/services#technology-solutions`
5. **Strategic Partnerships:**
   - *Description:* We collaborate with organisations, institutions, professionals and development partners to expand access to technology, knowledge and opportunities.
   - *Button:* `Partner With Us` &rarr; `/partnerships`

### Section 4: Technology Areas We Focus On
- **Section Title:** Technology Areas We Focus On
- **Section Subtitle:** Our training and capacity development programmes cover relevant and emerging areas of technology.
- **13 Interactive Focus Grid Items:**
  1. Data Analytics
  2. Data Science
  3. Artificial Intelligence
  4. Machine Learning
  5. AI Agents and Automation
  6. Software Development
  7. Web Development
  8. Digital Data Collection
  9. ODK and KoboToolbox
  10. Generative AI
  11. Digital Productivity
  12. Cloud Technology
  13. Cybersecurity
- **CTA Button:** `Explore All Training Areas` &rarr; `/training`

### Section 5: Why Choose Symbraz Global?
- **Section Title:** Why Choose Symbraz Global?
- **6 Core Value Pillars:**
  - **Practical Learning:** Our programmes emphasise hands-on learning, practical exercises and real-world applications.
  - **Relevant Technology Skills:** We focus on technology areas that support professional development and organisational needs.
  - **Industry Knowledge:** Our programmes draw on professional experience and practical industry knowledge.
  - **Professional Mentorship:** We promote knowledge sharing and professional guidance through experienced mentors.
  - **Flexible Learning:** We support different learning formats to accommodate individuals and organisations.
  - **Strategic Collaboration:** We work with partners and professionals to expand opportunities and improve access to technology education.

### Section 6: Our Learning Approach
- **Section Title:** Our Learning Approach
- **Section Subtitle:** Learn. Apply. Grow.
- **4-Stage Framework:**
  1. **Learn:** Build a strong foundation through structured learning sessions, guided instruction and relevant learning materials.
  2. **Practise:** Apply your knowledge through practical exercises, assignments and real-world projects.
  3. **Connect:** Engage with professionals, mentors and other learners to exchange knowledge and develop meaningful connections.
  4. **Grow:** Strengthen your capabilities, build your portfolio and prepare for new professional opportunities.

### Section 7: Corporate Training Spotlight
- **Heading:** Build a More Capable Workforce
- **Description:** Technology continues to change how organisations operate. Equip your workforce with relevant digital capabilities through customised corporate training programmes designed around your organisational needs.
- **CTA Button:** `Request Corporate Training` &rarr; `/corporate`

### Section 8: Partnerships Spotlight
- **Heading:** Let's Build Opportunities Together
- **Description:** We believe collaboration creates opportunities for growth. We welcome partnerships with organisations, institutions, professionals and technology stakeholders interested in advancing digital capabilities and sustainable development.
- **CTA Button:** `Become a Partner` &rarr; `/partnerships`

### Section 9: Final Conversion Banner
- **Heading:** Your Next Step Starts With the Right Skills.
- **Description:** Explore technology training opportunities, strengthen your professional capabilities or work with us to develop your organisation's digital capacity.
- **Dual CTAs:**
  - `Explore Training` &rarr; `/training`
  - `Contact Us` &rarr; `/contact`

---

## 8. Services and Technology Training Structure

### 8.1 Services Overview (`/services`)
Detailed breakdown of the 5 core capabilities:
1. **Technology Training:** Description of structured curricula across all 13 domains.
2. **Corporate Training:** Customised workforce transformation.
3. **Professional Mentor Network:** Bridging industry leaders with emerging tech talent.
4. **Technology Solutions:** Practical software, workflow automation, and digital solutions.
5. **Strategic Partnerships:** Joint ventures with academic and development partners.

### 8.2 Technology Training Page (`/training`)
- **Heading:** Technology Training That Moves You Forward
- **Introductory Copy:** Develop practical digital skills through structured technology training programmes designed to support your professional growth. Whether you are starting your technology journey, strengthening your existing skills or exploring emerging technologies, Symbraz Global provides learning opportunities that connect knowledge with practical application.
- **Action Button:** `Explore Available Programmes`

#### 13 Training Track Definitions:
1. **Data Analytics:** Learn how to collect, organise, analyse and interpret data to support informed decision-making.
2. **Data Science:** Develop the knowledge and practical skills required to work with data, apply analytical methods and build data-driven solutions.
3. **Artificial Intelligence:** Understand AI concepts, applications and tools used to solve practical problems across different industries.
4. **Machine Learning:** Learn how machine learning models work, how to prepare data and how to develop predictive solutions.
5. **AI Agents and Automation:** Understand how AI agents and automation systems support task execution, workflows and organisational productivity.
6. **Software Development:** Build technical skills in designing, developing, testing and maintaining software applications.
7. **Web Development:** Learn how to build responsive websites and web applications using relevant web technologies.
8. **Digital Data Collection:** Develop practical skills in digital data collection, survey design, mobile data gathering and field data management.
9. **ODK and KoboToolbox:** Learn how to design digital forms, deploy surveys, collect field data and manage digital data collection workflows using ODK and KoboToolbox.
10. **Generative AI:** Learn how to use generative AI tools for content creation, research, productivity and problem-solving.
11. **Digital Productivity:** Develop skills in digital tools and workflows that improve professional efficiency and collaboration.
12. **Cloud Technology:** Understand cloud computing concepts, services and infrastructure used to support modern digital systems.
13. **Cybersecurity:** Develop an understanding of digital security principles, online safety and methods for protecting information systems.

#### Programme Detail Specification
Every programme listing must support the following data points:
- Programme overview & learning objectives
- Who should apply & prerequisites
- Skills acquired upon completion
- Curriculum and modules breakdown
- Programme duration & schedule
- Training format (Physical, Virtual, Hybrid)
- Start date, end date & registration deadline
- Training fee (stated transparently or upon request)
- Certificate information
- **Cohort Status Indicator:**
  - `Registration Open` (Active green badge)
  - `Coming Soon` (Amber badge)
  - `Registration Closed` (Red/Slate badge)
  - `Ongoing` (Blue badge)
  - `Completed` (Muted badge)

#### Training Registration Workflow
- **Confirmed Registration Mechanism:**
  - The website must direct participants to the official KoboToolbox registration form:
    **`https://ee.kobotoolbox.org/x/5U6ic82C`**
  - Buttons (`Register Now`, `Apply for Cohort`) must link directly to this URL opening in a new tab (`target="_blank" rel="noopener noreferrer"`).
  - *Note:* This registration link is subject to change per cohort; the codebase must store this URL as a configurable constant.
  - KoboToolbox is strictly for training registrations, never for general enquiries.

---

## 9. Corporate Training Requirements (`/corporate`)

- **Page Title:** Corporate Training and Digital Capacity Development
- **Tagline:** Equip Your Workforce for the Digital Future.
- **Introductory Narrative:** Technology continues to transform how organisations operate. Symbraz Global works with organisations to design and deliver customised technology training programmes based on their workforce requirements, institutional objectives and operational needs. Our approach focuses on practical learning and relevant technology applications that support organisational development.

### 9.1 Corporate Training Tracks
- Data Analytics and Data Management
- Data Science
- Artificial Intelligence
- AI Agents and Automation
- Machine Learning
- Software Development
- Digital Transformation
- Digital Data Collection
- Generative AI and Workplace Productivity
- Cloud Technology
- Digital Tools and Collaboration

### 9.2 Training Delivery Formats
- Physical classroom training
- Virtual training
- Hybrid training
- In-house organisational training
- Workshops and bootcamps
- Short professional development programmes
- Customised capacity development programmes

### 9.3 Client Profiles (Who We Work With)
- Private companies
- Government institutions
- Non-governmental organisations (NGOs)
- Development organisations
- Educational institutions
- Startups and technology companies
- Professional associations
- Public and private sector teams

### 9.4 4-Step Corporate Engagement Process
1. **Understand Your Needs:** We engage with your organisation to understand its goals, workforce requirements and training needs.
2. **Design the Programme:** We develop a customised training plan based on the organisation's needs.
3. **Deliver the Training:** We deliver the programme through an agreed training format and schedule.
4. **Review and Evaluate:** We assess learning outcomes and gather feedback to support continuous improvement.

### 9.5 Corporate Training Enquiry Workflow
- **Section Heading:** Build a More Capable Workforce
- **Prompt:** Tell us about your organisation and the skills your workforce needs. Our team will work with you to explore a suitable training programme.
- **Mechanism:** Corporate inquiry form routing to `info@symbraz.com` (or pre-selecting "Corporate Training" on the `/contact` form).

---

## 10. Mentor Application Process (`/mentors`)

- **Hero Title:** Share Your Knowledge. Shape Professional Growth.
- **Narrative:** Symbraz Global is building a network of experienced professionals who are committed to sharing knowledge, guiding learners and supporting professional development. We welcome professionals with relevant industry experience and expertise who are interested in mentoring individuals, sharing practical knowledge and contributing to a growing professional community.

### 10.1 Benefits of Mentoring
- Share your professional experience and knowledge.
- Support the development of emerging professionals.
- Connect with learners and other experienced professionals.
- Contribute to technology and professional capacity development.
- Expand your professional network.
- Participate in knowledge-sharing opportunities.

### 10.2 Mentorship Focus Areas
Data Analytics, Data Science, Artificial Intelligence, Machine Learning, Software Development, Web Development, Cloud Technology, Business and Entrepreneurship, Product Management, Digital Transformation, Career Development, Technology Leadership.

### 10.3 Mentor Application Submission Mechanism
- **Confirmed Workflow:**
  - The website **must link directly** to the company's existing official Google Forms application:
    **`https://forms.gle/YW4hGBoW7YH5iUSZ7`**
  - **Strict Constraint:** Do **not** create a duplicate internal application form or database.
  - The action button (`Apply to Become a Mentor`, `Submit Mentor Application`) must open the Google Form in a new tab with proper accessibility labeling.
  - For informational purposes, the page outlines the requirements collected on the form (Full Name, Contact, Title, Organisation, Expertise, Experience, LinkedIn, Bio, Interests, CV link).

---

## 11. Strategic Partnerships (`/partnerships`)

- **Hero Title:** Building Partnerships That Create Opportunities
- **Narrative:** At Symbraz Global, we believe collaboration is essential to expanding access to technology, knowledge and professional opportunities. We welcome partnerships with organisations, institutions, businesses, technology companies, development organisations and professionals interested in advancing digital capabilities and sustainable growth.

### 11.1 Partnership Models
1. **Technology Partnerships:** Collaboration with technology companies, developers and digital service providers.
2. **Training Partnerships:** Working with institutions and organisations to design, deliver and expand technology training programmes.
3. **Institutional Partnerships:** Collaborating with educational institutions, government agencies and professional bodies.
4. **Corporate Partnerships:** Working with businesses and organisations seeking to strengthen digital capacity.
5. **Programme Partnerships:** Collaborating on technology education, skills development and professional development initiatives.
6. **Knowledge and Mentorship Partnerships:** Connecting professionals, experts and mentors with learners and organisations.

### 11.2 Why Partner With Symbraz Global?
- Access to technology training and capacity development opportunities.
- Opportunities to collaborate on practical programmes.
- Knowledge exchange and professional networking.
- Joint programme development and delivery.
- Opportunities to support digital skills development.
- Access to a growing network of professionals and learners.

### 11.3 Partnership Action
- Button: `Discuss a Partnership` &rarr; Links to `/contact?type=Partnership` to initiate collaboration discussions.

---

## 12. Symbraz Orbit & Symbraz Global Foundation

### 12.1 Symbraz Orbit (`/orbit`)
- **Status:** Strictly a **Coming Soon** page.
- **Requirement:**
  - Display an attractive, brand-aligned splash/teaser section.
  - Highlight: *"Orbit — Coming Soon. Symbraz Global's upcoming digital product ecosystem designed to scale digital productivity and capabilities."*
  - **Explicit Exclusion:** Do **not** build or attempt to build the Orbit SaaS application.

### 12.2 Symbraz Global Foundation (`/foundation` or Modal State)
- **Status:** Dedicated non-profit entity.
- **Confirmed Requirement:**
  - The Foundation is the nonprofit arm of Symbraz Global Limited and will operate on an independent domain in the future.
  - Building the Foundation website is **NOT** part of this project.
  - The website must provide a link or button indicating the Foundation.
  - Until the Foundation website is launched, clicking this link must display a dignified, clear **Coming Soon** state (e.g., a dedicated `/foundation` teaser page or a modal explaining that the Foundation website is currently in development).
  - **Strict Constraint:** Never use a broken `#` or unhandled placeholder link.

---

## 13. Insights and News (`/insights`)

- **Title:** Insights, Ideas and Updates
- **Introductory Copy:** Explore insights, educational resources, technology updates and company news from Symbraz Global. Our content is designed to encourage learning, share knowledge and provide useful information on technology, digital skills, professional development and organisational growth.

### 13.1 Content Categories
Technology, Artificial Intelligence, Data Science and Analytics, Software Development, Digital Skills, Corporate Training, Professional Development, Company News, Events and Programmes, Industry Insights.

### 13.2 Article Display Specification
Each article must display:
- Article Title
- Featured Image (stored locally)
- Category Pill Badge
- Publication Date & Reading Time
- Author Name
- Brief Introduction / Excerpt
- Full Content Layout (`/insights/[slug]`)
- Social Media Sharing links (LinkedIn, X, Facebook, WhatsApp)

### 13.3 Newsletter Subscription
- **Section Heading:** Stay Connected With Symbraz Global
- **Copy:** Receive updates on technology training, professional development opportunities, company news and relevant industry insights.
- **Form Fields:** Full Name, Email Address.
- **CTA Button:** `Subscribe`
- **Confirmation Message:** *"Thank you for subscribing to Symbraz Global insights."*

---

## 14. Careers (`/careers`)

- **Hero Title:** Build Your Future With Symbraz Global.
- **Narrative:** We believe in the value of talent, collaboration and continuous development. Symbraz Global welcomes individuals who are interested in contributing to technology education, organisational development, innovation and professional collaboration. Explore available opportunities to work, learn and grow with us.

### 14.1 Employment & Collaboration Categories
- Full-time positions
- Part-time positions
- Contract opportunities
- Internship opportunities
- Volunteer opportunities
- Professional collaboration opportunities

### 14.2 Role Card Specification
- Job Title
- Department / Track
- Location (e.g., Kaduna / Remote / Hybrid)
- Employment Type (Full-time, Contract, Internship, etc.)
- Application Deadline
- Brief Requirements Summary
- CTAs: `View Details` | `Apply Now` (routing to email application or careers form).
- *Default State:* When no active vacancies exist, display an encouraging general talent inquiry callout inviting professionals to submit their CVs to `info@symbraz.com`.

---

## 15. Contact Page and Enquiry System (`/contact`)

- **Hero Title:** Let's Start a Conversation.
- **Narrative:** Whether you are interested in our training programmes, corporate services, mentorship network or partnership opportunities, we would like to hear from you. Contact our team and let us know how we can work together.

### 15.1 Official Contact Information
- **Company Address:** Hafsat Plaza, Constitution Road, Kaduna North, Nigeria.
- **Official Telephone:** `+2348122222060`
- **Official WhatsApp:** `+2348122222060` (with direct `https://wa.me/2348122222060` click-to-chat integration).
- **Official Contact Email:** `info@symbraz.com`
  - *Implementation Status:* The domain is owned; the mailbox is being activated prior to public launch. Form dispatch must be pre-configured to forward to this address and rigorously tested once active.
- **Official Social Channels:** LinkedIn, Instagram, X, Facebook.

### 15.2 Contact Form Specification
- **Fields:**
  1. **Full Name** (Text, Required)
  2. **Email Address** (Email, Required, RFC 5322 validation)
  3. **Phone Number** (Tel, Required, E.164 format supported)
  4. **Organisation** (Text, Optional)
  5. **Enquiry Type** (Dropdown Select, Required):
     - Technology Training
     - Corporate Training
     - Mentorship
     - Partnership
     - Technology Solutions
     - Careers
     - Orbit
     - General Enquiry
     - Other
  6. **Subject** (Text, Required)
  7. **Message** (Textarea, Required, min 20 characters)
- **Spam Mitigation:** Invisible Honeypot field and client rate-limiting.
- **Submission Feedback:**
  - *Success Message:* *"Thank you for contacting Symbraz Global. Your message has been received. Our team will get back to you as soon as possible."*
  - *Error State:* Inline field highlighting and a clear retry notification.

---

## 16. Legal Pages (Privacy Policy, Terms of Use, Cookie Policy)

All three legal documents must be fully formatted, accessible via direct URLs and footer links.

### 16.1 Privacy Policy (`/privacy`)
- Symbraz Global Limited respects the privacy of all visitors, learners, applicants, mentors, and partners.
- Details data collection when submitting enquiries, registering for training, applying for careers/mentorship, or subscribing to newsletters.
- Information collected: names, emails, phone numbers, organizational details, professional CVs.
- Permitted use of data: responding to inquiries, processing registrations, vetting mentors, communicating program updates, improving services.
- Data protection standards: strict safeguarding against unauthorized access; absolute guarantee that personal data is never sold.
- Contact for data rights: `info@symbraz.com`.

### 16.2 Terms of Use (`/terms`)
- Governing terms for accessing and interacting with `symbraz.com`.
- Intellectual property clause: all logos, text, course outlines, brand marks, and designs are exclusive property of Symbraz Global Limited.
- Visitor obligations: accurate information submission, lawful usage, non-disruption of website infrastructure.
- Service disclaimers: training dates, fees, and curricula subject to operational updates; enquiry submission does not guarantee admission, employment, or partnership approval.

### 16.3 Cookie Policy (`/cookies`)
- Explains the use of cookies and local storage for functional navigation, visitor traffic analysis, and performance monitoring.
- Provides clear instructions on how users may manage or disable cookies via their browser settings.
- Features a non-intrusive cookie notification banner on the first visit with an "Accept" acknowledgement.

---

## 17. External Integrations and Form Submission Requirements

| Integration / Form | Target URL / Destination | Execution Pattern |
| :--- | :--- | :--- |
| **Training Registration** | `https://ee.kobotoolbox.org/x/5U6ic82C` | External link opening in new tab (`_blank`). Stored as a centralized constant so it can be updated easily. |
| **Mentor Application** | `https://forms.gle/YW4hGBoW7YH5iUSZ7` | External link opening in new tab (`_blank`). Zero internal form duplication. |
| **General & Corporate Enquiries** | `info@symbraz.com` | Serverless form action / API route (e.g. Resend / Formspree) with honeypot security. Must be validated once the mailbox is activated. |
| **WhatsApp Direct Chat** | `https://wa.me/2348122222060` | Direct click-to-chat link with pre-filled greeting message. |
| **Social Media Profiles** | Official LinkedIn, Instagram, X, Facebook links | External links opening in new tab (`rel="noopener noreferrer"`). |

---

## 18. Non-Functional Requirements

### 18.1 Search Engine Optimisation (SEO)
- Unique page `<title>` tags adhering to the pattern: `[Page Name] | Symbraz Global — Sustainable Global Partnership`.
- Structured meta descriptions for all 15 routes.
- Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) and Twitter Card metadata.
- Semantic HTML hierarchy: single `<h1>` per page, sequential `<h2>` and `<h3>` tags.
- Auto-generated `sitemap.xml` and `robots.txt`.

### 18.2 Accessibility and Responsive Design
- Compliance with **WCAG 2.1 AA** standards.
- Color contrast ratios must exceed 4.5:1 for body copy and 3:1 for large display headings.
- Explicit `:focus-visible` styling on all interactive links, buttons, and form inputs.
- Screen reader accessibility: descriptive `aria-label` attributes on icon-only buttons.
- Fully responsive across screen viewports from 320px to 2560px+.
- Respect user preference for `prefers-reduced-motion`.

### 18.3 Performance Requirements
- Google Lighthouse Performance score $\ge 90$ on both mobile and desktop.
- Core Web Vitals targets:
  - **LCP (Largest Contentful Paint):** $\le 2.0$ seconds.
  - **FID / INP (Interaction to Next Paint):** $\le 100$ milliseconds.
  - **CLS (Cumulative Layout Shift):** $\le 0.05$.
- Zero external image hotlinking; modern formats (WebP/AVIF) with explicit width/height dimensions to prevent layout shifts.

### 18.4 Content Management Considerations
- Programme catalogues, team data, focus areas, and insights metadata should be organized in structured data files (e.g., JSON or TypeScript data modules) to ensure effortless updates without altering UI code.

### 18.5 Security and Privacy
- Strict HTTPS enforcement.
- Sanitize all text input against cross-site scripting (XSS).
- Environment variables for all API keys (e.g., email dispatch keys); never leak secrets to client bundles.
- Anti-spam honeypot mechanism on all form endpoints.

---

## 19. Explicit Project Exclusions

To prevent scope creep, the following features are **strictly out of scope**:
1. **No Learning Management System (LMS):** No student logins, video streaming portals, lesson tracking, or quiz engines.
2. **No On-Site Payment Processing:** No payment gateways (Stripe, Paystack, Flutterwave) integrated on the site. Fees are paid via external cohort registration instructions.
3. **No User Accounts / Dashboards:** No authentication, password resets, or member areas.
4. **No Orbit Application Development:** Orbit is strictly a "Coming Soon" teaser page.
5. **No Symbraz Global Foundation Website Development:** The Foundation website is an independent project; the current site only links to its Coming Soon state.
6. **No Duplicate Mentor Application System:** All mentor submissions redirect to the confirmed Google Form.

---

## 20. Outstanding Information and Pre-Launch Decisions

The following items must be resolved by the company stakeholders prior to public deployment:
1. **Activation of `info@symbraz.com`:** Mailbox server configuration must be completed and tested with live contact form submissions.
2. **Official Logo Asset Files:** High-resolution SVG/PNG assets for the official Symbraz Global logo (primary version, white/inverted version, favicon) must be supplied and placed into the project's static assets.
3. **Cohort Schedule & Pricing Details:** Final start dates, durations, and fee structures for initial training cohorts.
4. **Insights Initial Content:** 2–3 initial articles/posts to populate the Insights & News section.
5. **Team / Leadership Bios:** Confirmation of whether a team/leadership section is desired on the About Us page.

---

## 21. Acceptance Criteria

| Area | Acceptance Criteria |
| :--- | :--- |
| **Branding & Visuals** | Official colours (`#F66207` Orange, `#0A117B` Blue, `#FFFFFF`) applied consistently. Logo renders sharply with correct aspect ratio. |
| **Content Accuracy** | Verbatim representation of company descriptions, services, training tracks, values, and policies without fabricated statistics or claims. |
| **External Routing** | Training registration opens `https://ee.kobotoolbox.org/x/5U6ic82C` in a new tab. Mentor application opens `https://forms.gle/YW4hGBoW7YH5iUSZ7` in a new tab. |
| **Social Links** | All 4 official social channels (LinkedIn, Instagram, X, Facebook) navigate to the exact confirmed company URLs. |
| **Placeholders** | Symbraz Orbit and Symbraz Global Foundation display high-quality, professional Coming Soon states without broken links. |
| **Responsiveness** | Navigation drawer opens smoothly on mobile; all grids collapse cleanly; no horizontal scrolling on viewports down to 320px. |
| **Form Integrity** | Contact form validates mandatory fields, rejects invalid email formats, and provides immediate user feedback upon submission. |
| **Performance & SEO** | Valid semantic tags, dynamic sitemap, Open Graph tags, and 90+ Lighthouse score. |
