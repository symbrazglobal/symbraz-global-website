# Information Architecture & Routing

> **Functional Source of Truth Reference:** This document is strictly aligned with [`FRD.md`](../FRD.md).

---

## 1. High-Level Sitemap

```
symbraz.com/
│
├── / (1. Home)
│
├── /about (2. About Us)
│   ├── Mission & Vision
│   ├── Core Values (6 Pillars)
│   └── Operating Philosophy
│
├── /services (3. Services Overview)
│   ├── Technology Training
│   ├── Corporate Training
│   ├── Professional Mentor Network
│   ├── Technology Solutions
│   └── Strategic Partnerships
│
├── /training (4. Technology Training Catalogue)
│   ├── /training/data-analytics
│   ├── /training/data-science
│   ├── /training/artificial-intelligence
│   ├── /training/machine-learning
│   ├── /training/ai-agents-automation
│   ├── /training/software-development
│   ├── /training/web-development
│   ├── /training/digital-data-collection
│   ├── /training/odk-kobotoolbox
│   ├── /training/generative-ai
│   ├── /training/digital-productivity
│   ├── /training/cloud-technology
│   ├── /training/cybersecurity
│   └── [External Registration] &rarr; KoboToolbox (https://ee.kobotoolbox.org/x/5U6ic82C)
│
├── /corporate (5. Corporate Training & Capacity Development)
│   ├── Corporate Focus Tracks
│   ├── Delivery Formats
│   ├── 4-Step Engagement Process
│   └── Corporate Enquiry Mechanism
│
├── /mentors (6. Become a Mentor)
│   ├── Value Proposition & Benefits
│   ├── 12 Mentorship Focus Areas
│   └── [External Application] &rarr; Google Forms (https://forms.gle/YW4hGBoW7YH5iUSZ7)
│
├── /partnerships (7. Strategic Partnerships)
│   ├── 6 Partnership Models
│   └── Partnership Enquiry Trigger &rarr; /contact?type=Partnership
│
├── /orbit (8. Symbraz Orbit — Coming Soon)
│
├── /foundation (Symbraz Global Foundation — Coming Soon State)
│
├── /insights (9. Insights & News)
│   ├── Topic Categories
│   ├── Article Detail Template (/insights/[slug])
│   └── Newsletter Subscription
│
├── /careers (10. Careers & Opportunities)
│   ├── Collaboration Categories
│   └── Opportunity Detail Cards & Application Instructions
│
├── /contact (11. Contact Us)
│   ├── Office Physical Address & Contact Coordinates
│   ├── Direct WhatsApp Integration (https://wa.me/2348122222060)
│   └── Structured Enquiry Form (9 Categories)
│
└── Legal Pages
    ├── /privacy (13. Privacy Policy)
    ├── /terms (14. Terms of Use)
    └── /cookies (15. Cookie Policy)
```

---

## 2. Navigation Architecture

### 2.1 Desktop Header Navigation
- **Brand Logo:** Official Symbraz Global logo on the left (linking to `/`), preserving natural aspect ratio.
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
  - `Foundation` (Linking to `/foundation` or opening a "Coming Soon" state).
- **Header Action CTA:** Primary button styled in `#F66207` Orange labeled `Explore Training` (linking to `/training`).

### 2.2 Mobile Navigation Drawer
- Hamburger trigger for viewports `< 1024px`.
- Accessible slide-out panel featuring:
  - Full primary navigation links
  - Foundation teaser link
  - Careers link (`/careers`)
  - Direct WhatsApp click-to-chat (`https://wa.me/2348122222060`)
  - Official social media links
  - Direct CTA button: `Explore Training` (`/training`)

### 2.3 Global Footer Structure

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ [COLUMN 1: BRAND]                                                                      │
│ • Official Symbraz Global Logo                                                         │
│ • Tagline: "Sustainable Global Partnership."                                           │
│ • Supporting Motto: "Systems. Scale. Sustainability."                                  │
│ • Short Summary: Practical technology training and corporate capacity development.      │
│ • Address: Hafsat Plaza, Constitution Road, Kaduna North, Nigeria                       │
│ • Phone & WhatsApp: +2348122222060                                                     │
│ • Email: info@symbraz.com (mailbox being activated)                                    │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ [COLUMN 2: QUICK LINKS]                                                                │
│ • Home (/)                                                                             │
│ • About Us (/about)                                                                    │
│ • Services (/services)                                                                 │
│ • Technology Training (/training)                                                      │
│ • Corporate Training (/corporate)                                                      │
│ • Become a Mentor (/mentors)                                                           │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ [COLUMN 3: ENGAGEMENT & PRODUCTS]                                                      │
│ • Strategic Partnerships (/partnerships)                                               │
│ • Symbraz Global Foundation (Coming Soon)                                              │
│ • Symbraz Orbit (Coming Soon)                                                          │
│ • Insights & News (/insights)                                                          │
│ • Careers (/careers)                                                                   │
│ • Contact Us (/contact)                                                                │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ [COLUMN 4: LEGAL & SOCIAL]                                                             │
│ • Privacy Policy (/privacy)                                                            │
│ • Terms of Use (/terms)                                                                │
│ • Cookie Policy (/cookies)                                                             │
│ • Social Media Profiles:                                                               │
│   - LinkedIn: https://www.linkedin.com/company/symbraz-global/                          │
│   - Instagram: https://www.instagram.com/symbrazglobal/                                │
│   - X: https://x.com/SymbrazGlobal                                                     │
│   - Facebook: https://www.facebook.com/profile.php?id=61594571930722                   │
│ • Copyright © 2026 Symbraz Global Limited. All rights reserved.                        │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Form Schemas & External Workflows

### 3.1 Form A: General Contact Form (`/contact`)

| Field | Type | Validation / Requirements |
| :--- | :--- | :--- |
| **Full Name** | Text | Required, min 3 characters |
| **Email Address** | Email | Required, RFC 5322 compliant |
| **Phone Number** | Tel | Required, E.164 international format |
| **Organisation** | Text | Optional |
| **Enquiry Type** | Dropdown Select | Required (One of 9 options):<br>1. `Technology Training`<br>2. `Corporate Training`<br>3. `Mentorship`<br>4. `Partnership`<br>5. `Technology Solutions`<br>6. `Careers`<br>7. `Orbit`<br>8. `General Enquiry`<br>9. `Other` |
| **Subject** | Text | Required, min 5 characters |
| **Message** | Textarea | Required, min 20 characters |
| **Honeypot** | Hidden Text | Must remain empty (anti-spam mitigation) |

**Submission Response:**
> *"Thank you for contacting Symbraz Global. Your message has been received. Our team will get back to you as soon as possible."*

---

### 3.2 Form B: Corporate Training Enquiry (`/corporate`)

Provides an in-page enquiry mechanism routing directly to `info@symbraz.com` (or pre-populating the `/contact` form with `type=Corporate+Training`):

| Field | Type | Validation / Requirements |
| :--- | :--- | :--- |
| **Contact Person Name** | Text | Required |
| **Official Email** | Email | Required, business email preferred |
| **Phone Number** | Tel | Required |
| **Organisation / Institution** | Text | Required |
| **Industry / Sector** | Select | Private Sector, Government, NGO, Startup, Education, Other |
| **Workforce / Team Size** | Select | 1–10, 11–50, 51–200, 200+ |
| **Target Training Tracks** | Multi-select | Data Analytics, AI & Automation, Software Dev, Cloud, etc. |
| **Preferred Delivery Format** | Select | In-house physical, Virtual, Hybrid, Executive Bootcamp |
| **Specific Objectives & Details**| Textarea | Required, min 20 characters |

---

### 3.3 Workflow C: Mentor Application (`/mentors`)

> [!IMPORTANT]
> **Strict Implementation Boundary:** As mandated in `FRD.md` Section 10.3, the website **must link directly** to the official external Google Forms application. Under no circumstances should an internal application form or database be created.

- **Action Destination:** `https://forms.gle/YW4hGBoW7YH5iUSZ7`
- **Execution Pattern:** External link opening in a new tab (`target="_blank" rel="noopener noreferrer"`).
- **Page Information Display:** For applicant clarity, the `/mentors` page outlines the information collected on the form:
  - Full Name, Email, Phone Number, Country of Residence
  - Current Professional Title & Organisation
  - Area of Expertise & Years of Professional Experience
  - LinkedIn Profile URL & Portfolio / Website Link
  - Short Professional Biography
  - Mentorship Interests & Preferred Mentorship Format
  - CV / Resume Link
  - Consent to Terms & Privacy

---

### 3.4 Workflow D: Training Registration (`/training`)

> [!IMPORTANT]
> **Strict Implementation Boundary:** As mandated in `FRD.md` Section 8.2, all course registration actions must direct learners to the official KoboToolbox registration portal. Do not build an internal registration system or a KoboToolbox API integration.

- **Action Destination:** `https://ee.kobotoolbox.org/x/5U6ic82C`
- **Execution Pattern:** External link opening in a new tab (`target="_blank" rel="noopener noreferrer"`).
- **Code Standard:** Stored as a centralized constant (e.g., `KOBO_TRAINING_REGISTRATION_URL`) to allow seamless updates across cohort cycles.

---

### 3.5 Form E: Newsletter Subscription (Footer & Insights)

| Field | Type | Validation |
| :--- | :--- | :--- |
| **Full Name** | Text | Required |
| **Email Address** | Email | Required, valid email format |

**Submission Response:**
> *"Thank you for subscribing to Symbraz Global insights."*
