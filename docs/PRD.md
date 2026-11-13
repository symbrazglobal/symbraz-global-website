# Product Requirements Document (PRD)

## Project: Symbraz Global Corporate & Training Website
- **Document Version:** 1.1.0  
- **Company:** Symbraz Global Limited  
- **Official Domain:** [https://symbraz.com](https://symbraz.com)  
- **Status:** Approved for Implementation (Aligned with `FRD.md`)  
- **Authoritative Source of Truth:** [`FRD.md`](../FRD.md)

---

## 1. Executive Summary

Symbraz Global Limited is a technology and capacity development company committed to equipping individuals and organisations with the knowledge, skills, and digital capabilities required to thrive in an increasingly digital world.

The website serves as the primary digital gateway for Symbraz Global. It establishes institutional credibility, showcases training catalogues and corporate services, attracts industry mentors, facilitates partnerships, and drives inbound lead capture.

- **Official Tagline:** *Sustainable Global Partnership.*
- **Supporting Message:** *Systems. Scale. Sustainability.*
- **Learning Approach Motto:** *Learn. Apply. Grow.*
- **Central Narrative:** *Symbraz Global develops digital capabilities through practical technology education, corporate training and professional collaboration.*

---

## 2. Goals & Objectives

### Primary Business Goals
1. **Institutional Credibility & Brand Authority:** Establish Symbraz Global as a trusted technology education and capacity development firm.
2. **Lead Generation for Training:** Funnel prospective learners into active technology training cohorts.
3. **B2B Inquiries:** Drive qualified inbound corporate training contracts and capacity development engagements from private enterprises, government bodies, and NGOs.
4. **Talent & Mentor Acquisition:** Channel experienced industry leaders and practitioners into the Symbraz Mentor Network.
5. **Partnership Pipeline:** Engage universities, technology companies, and development organizations in strategic collaborations.

### Key Success Metrics (KPIs)
- High engagement across technology training catalogues and service pillars.
- Inbound enquiry volume across Corporate Training and General Contact forms.
- Seamless redirection and conversion to the external KoboToolbox registration form and Google Form mentor application.
- Page load speed (<2.0s Largest Contentful Paint, 90+ Lighthouse score across mobile and desktop).

---

## 3. Target Audience & Personas

| Persona | Profile & Needs | Primary User Journey |
| :--- | :--- | :--- |
| **Individual Learners & Tech Enthusiasts** | Students, career switchers, and working professionals seeking practical, job-ready digital capabilities. | Home &rarr; Technology Training &rarr; Programme Details &rarr; External Registration (KoboToolbox: `https://ee.kobotoolbox.org/x/5U6ic82C`) |
| **Corporate Organizations & HR Executives** | Private enterprises, startups, and public bodies seeking customized digital upskilling and workforce transformation. | Home &rarr; Corporate Training &rarr; Delivery Models / Process &rarr; Corporate Enquiry Form (`info@symbraz.com`) |
| **Industry Professionals & Potential Mentors** | Experienced practitioners wishing to give back, expand networks, and guide emerging talent. | Home &rarr; Become a Mentor &rarr; Value Proposition &rarr; External Application (Google Form: `https://forms.gle/YW4hGBoW7YH5iUSZ7`) |
| **Institutional & Strategic Partners** | Universities, development agencies, NGOs, and tech vendors seeking joint training initiatives. | Home &rarr; Strategic Partnerships &rarr; Review Models &rarr; Partnership Contact Form |
| **Prospective Employees & Fellows** | Tech instructors, content creators, researchers, and operational talent. | Home &rarr; Careers &rarr; Opportunities &rarr; Application Instructions (`info@symbraz.com`) |

---

## 4. Scope & Phasing

### Phase 1 Scope (Current)
- High-performance, responsive multi-page corporate marketing and informational website.
- Complete content modules (Home, About Us, Services, Technology Training, Corporate Training, Become a Mentor, Strategic Partnerships, Symbraz Orbit Coming Soon, Symbraz Global Foundation Coming Soon state, Insights & News with article template, Careers, Contact Us, and Legal policies).
- Structured enquiry forms with client-side validation and serverless email dispatch to `info@symbraz.com` (Contact, Corporate Enquiry, Newsletter).
- Seamless external linking to confirmed third-party workflows:
  - **Training Registration:** `https://ee.kobotoolbox.org/x/5U6ic82C` (KoboToolbox)
  - **Mentor Application:** `https://forms.gle/YW4hGBoW7YH5iUSZ7` (Google Form)
- Direct WhatsApp click-to-chat integration (`https://wa.me/2348122222060`).
- Confirmed official social media channel links (LinkedIn, Instagram, X, Facebook).
- Complete Search Engine Optimisation (metadata, Open Graph tags, semantic HTML, dynamic sitemap).

### Explicit Project Exclusions (Strict Scope Boundaries)
To prevent scope creep, the following are **strictly out of scope**:
1. **No Learning Management System (LMS):** No student logins, video streaming portals, lesson tracking, or quiz engines.
2. **No On-Site Payment Processing:** No payment gateways (Stripe, Paystack, Flutterwave) integrated on the site. Training fees are handled via cohort registration procedures.
3. **No User Accounts / Dashboards:** No authentication, password management, or member portals.
4. **No Orbit Application Development:** Orbit is strictly an attractive "Coming Soon" teaser page.
5. **No Symbraz Global Foundation Website Development:** The Foundation is an independent non-profit entity that will have its own domain; this site provides only a Coming Soon teaser page (`/foundation`). Do not invent its mission, programmes, or achievements.
6. **No Duplicate Internal Mentor Application Form:** Mentor submissions redirect strictly to the confirmed Google Form (`https://forms.gle/YW4hGBoW7YH5iUSZ7`). Do not build an internal application form, CV upload system, backend submission endpoint, or database.
7. **No Internal Training Registration System or API Integration:** Registration buttons link directly to the official external KoboToolbox portal (`https://ee.kobotoolbox.org/x/5U6ic82C`). Do not build an internal registration system or KoboToolbox API integration.

---

## 5. Functional Requirements by Module

### 5.1 Navigation & Global Header
- Sticky/floating navigation header with the official Symbraz Global logo (maintaining aspect ratio).
- **Primary Desktop Links:**
  - `Home` (`/`)
  - `About Us` (`/about`)
  - `Services` (`/services`)
  - `Training` (`/training`)
  - `Corporate` (`/corporate`)
  - `Mentors` (`/mentors`)
  - `Partnerships` (`/partnerships`)
  - `Insights` (`/insights`)
  - `Contact` (`/contact`)
- **Secondary / Teaser Link:**
  - `Foundation` (Linking to `/foundation` or opening a "Coming Soon" modal).
- **Header Action CTA:** Primary button in `#F66207` Orange labeled `Explore Training` (linking to `/training`).
- Accessible mobile drawer menu for screens `< 1024px` with smooth transition, all navigation links, social shortcuts, and WhatsApp quick-chat.

### 5.2 Home Page (`/`)
- **Hero Section:** Super-title *"Sustainable Global Partnership"*, main heading *"Building Digital Capabilities for a Changing World"*, supporting paragraph, and primary CTAs (`Explore Our Training` &rarr; `/training`, `Corporate Training` &rarr; `/corporate`, `About Symbraz` &rarr; `/about`).
- **Narrative Introduction:** Brand narrative copy on equipping people and organisations with digital capabilities.
- **What We Do (5 Core Capability Pillars):**
  1. Technology Training (`/training`)
  2. Corporate Training (`/corporate`)
  3. Professional Mentor Network (`/mentors`)
  4. Technology Solutions (`/services#technology-solutions`)
  5. Strategic Partnerships (`/partnerships`)
- **Technology Focus Grid (13 Focus Areas):** Data Analytics, Data Science, Artificial Intelligence, Machine Learning, AI Agents and Automation, Software Development, Web Development, Digital Data Collection, ODK and KoboToolbox, Generative AI, Digital Productivity, Cloud Technology, Cybersecurity.
- **Why Choose Symbraz Global (6 Pillars):** Practical Learning, Relevant Technology Skills, Industry Knowledge, Professional Mentorship, Flexible Learning, Strategic Collaboration.
- **Our Learning Framework:** 4-stage model (*Learn &rarr; Practise &rarr; Connect &rarr; Grow*).
- **Corporate Training Spotlight:** *"Build a More Capable Workforce"* with CTA to `/corporate`.
- **Partnerships Spotlight:** *"Let's Build Opportunities Together"* with CTA to `/partnerships`.
- **Final High-Impact CTA:** *"Your Next Step Starts With the Right Skills."* with dual CTAs to `/training` and `/contact`.

### 5.3 About Us (`/about`)
- Narrative on company background, vision, and mission.
- **Vision:** *To become a globally recognised technology and capacity development company advancing digital skills, innovation and sustainable growth.*
- **Mission:** *To develop digital capabilities and strengthen organisational capacity through practical technology education, professional collaboration and innovative solutions.*
- **6 Core Values:** *Innovation, Excellence, Integrity, Collaboration, Growth, Sustainability*.
- **Operating Philosophy:** Technology creates greater value when people have the knowledge and capabilities to use it effectively.

### 5.4 Services Overview (`/services`)
- Detailed breakdown of all 5 capability pillars:
  1. Technology Training
  2. Corporate Training
  3. Professional Mentor Network
  4. Technology Solutions
  5. Strategic Partnerships
- Contextual CTAs routing users into appropriate conversion channels.

### 5.5 Technology Training (`/training`)
- Heading: *"Technology Training That Moves You Forward"*.
- Catalogue covering all **13 training tracks**:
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
- **5 Cohort Status Badges:**
  - `Registration Open` (Emerald/Green)
  - `Coming Soon` (Amber/Yellow)
  - `Registration Closed` (Slate/Red)
  - `Ongoing` (Blue)
  - `Completed` (Muted Slate)
- **Programme Detail Architecture:** Overview, learning objectives, prerequisites, target audience, duration, format, schedule, fees, and certification.
- **Registration Workflow:**
  - All registration action buttons (`Register Now`, `Apply for Cohort`) must link directly to the official KoboToolbox registration form:
    **`https://ee.kobotoolbox.org/x/5U6ic82C`**
  - **Strict Constraint:** Do not build an internal registration system or a KoboToolbox API integration.
  - Stored as a centralized, configurable constant in the codebase.
  - Opens in a new browser tab (`target="_blank" rel="noopener noreferrer"`).

### 5.6 Corporate Training (`/corporate`)
- Page Title: *"Corporate Training and Digital Capacity Development"*.
- Tagline: *"Equip Your Workforce for the Digital Future."*
- 11 Corporate focus tracks and 7 delivery formats (Physical, Virtual, Hybrid, In-house, Workshops/Bootcamps, Short programmes, Customised programmes).
- Client profiles: Private companies, Government institutions, NGOs, Development bodies, Educational institutions, Startups.
- 4-Step Corporate Process: *Understand Your Needs &rarr; Design the Programme &rarr; Deliver the Training &rarr; Review and Evaluate*.
- Corporate Enquiry Form / routing to `info@symbraz.com` (or pre-selecting Corporate Training on `/contact`).

### 5.7 Become a Mentor (`/mentors`)
- Hero Title: *"Share Your Knowledge. Shape Professional Growth."*
- Value proposition and benefits of mentoring (knowledge sharing, guiding emerging professionals, expanding networks).
- 12 Mentorship Focus Areas.
- **Confirmed Application Workflow:**
  - The website **must link directly** to the company's official Google Form:
    **`https://forms.gle/YW4hGBoW7YH5iUSZ7`**
  - **Strict Constraint:** No duplicate internal application form or database.
  - Outlines the information fields required on the form so prospective mentors are prepared prior to clicking through.

### 5.8 Strategic Partnerships (`/partnerships`)
- Hero Title: *"Building Partnerships That Create Opportunities"*.
- 6 Partnership Models: Technology Partnerships, Training Partnerships, Institutional Partnerships, Corporate Partnerships, Programme Partnerships, Knowledge and Mentorship Partnerships.
- CTAs routing to `/contact?type=Partnership`.

### 5.9 Symbraz Orbit (`/orbit`)
- Status: Strictly a **Coming Soon** teaser page.
- Teaser copy: *"Orbit — Coming Soon. Symbraz Global's upcoming digital product ecosystem designed to scale digital productivity and capabilities."*
- Explicit exclusion: Orbit SaaS product itself is not part of this website.

### 5.10 Symbraz Global Foundation (`/foundation`)
- **Status:** Simple **Coming Soon** page for the non-profit arm.
- The website provides an accessible route (`/foundation`) explaining that the Foundation website is currently in development (it is the non-profit arm of Symbraz Global Limited and will operate on an independent domain in the future).
- Strictly uses only confirmed company information without invented missions, programmes, or achievements. Never use a broken `#` or unhandled placeholder.

### 5.11 Insights & News (`/insights`)
- Educational articles and company updates categorized by domain.
- Article detail template (`/insights/[slug]`) with author, date, category tag, local featured image, and social sharing.
- Newsletter Subscription widget (Full Name, Email Address).

### 5.12 Careers (`/careers`)
- Opportunities overview: Full-time, Part-time, Contract, Internship, Volunteer, Professional collaboration.
- Role card specifications with job details and application routing to `info@symbraz.com`.
- Default callout when no vacancies are open.

### 5.13 Contact Us (`/contact`)
- Official Contact Info:
  - **Address:** Hafsat Plaza, Constitution Road, Kaduna North, Nigeria.
  - **Phone:** `+2348122222060`
  - **WhatsApp:** `+2348122222060` (`https://wa.me/2348122222060`)
  - **Email:** `info@symbraz.com` *(mailbox being activated)*
- Structured Contact Form with 9 enquiry types:
  1. Technology Training
  2. Corporate Training
  3. Mentorship
  4. Partnership
  5. Technology Solutions
  6. Careers
  7. Orbit
  8. General Enquiry
  9. Other
- Honeypot spam protection and client rate-limiting.

### 5.14 Global Footer & Legal Policies
- 4 Columns: Brand, Quick Links, Engagement & Products, Legal & Social.
- **Confirmed Social Channels:**
  - **LinkedIn:** `https://www.linkedin.com/company/symbraz-global/`
  - **Instagram:** `https://www.instagram.com/symbrazglobal/`
  - **X (Twitter):** `https://x.com/SymbrazGlobal`
  - **Facebook:** `https://www.facebook.com/profile.php?id=61594571930722`
- Legal Pages:
  - **Privacy Policy** (`/privacy`)
  - **Terms of Use** (`/terms`)
  - **Cookie Policy** (`/cookies`) with non-intrusive consent notice.
- Copyright: `Copyright © 2026 Symbraz Global Limited. All rights reserved.`

---

## 6. Non-Functional Requirements

### 6.1 Performance & Speed
- Sub-second initial response, static rendering for fast page delivery and SEO crawlability.
- Lighthouse performance score $\ge 90$ on both mobile and desktop.
- Core Web Vitals: LCP $\le 2.0$s, FID/INP $\le 100$ms, CLS $\le 0.05$.
- Zero external image hotlinking; all media assets hosted locally.

### 6.2 Mobile Responsiveness & Accessibility
- WCAG 2.1 AA compliant contrast ratios with official brand colors:
  - **Primary Orange:** `#F66207`
  - **Primary Blue:** `#0A117B`
- Responsive from 320px mobile viewports up to 4K ultra-wide screens.
- Screen reader accessibility: descriptive `aria-label` attributes on icon-only buttons.
- Visible focus rings (`:focus-visible`) on all interactive controls.
- Support for `prefers-reduced-motion`.

### 6.3 Security & Data Privacy
- Strict HTTPS enforcement.
- Form spam mitigation via invisible honeypot.
- Strict protection of personal data; no selling of user information.
- Environment variables for all secret keys in `.env.local`; never leak keys to client bundles.

---

## 7. Hierarchy & Precedence

This PRD is derived directly from and governed by [`FRD.md`](../FRD.md). If any discrepancies arise during development, [`FRD.md`](../FRD.md) shall always prevail as the authoritative functional specification.
