# Implementation Roadmap & Engineering Plan

> **Functional Source of Truth Reference:** This document is strictly aligned with [`FRD.md`](../FRD.md) and [`GEMINI.md`](../GEMINI.md).

---

## 1. Architecture & Tech Stack Recommendations

To achieve high-tier performance, SEO crawlability, and responsive UI without unnecessary complexity or dependencies, the authorized technical architecture is:

| Layer | Authorized Choice | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** | High-performance Server Components by default, Client Components where interactivity requires `'use client'`, static generation, dynamic SEO metadata. *(Initialization requires explicit user authorization).* |
| **Language** | **TypeScript** | Strict type safety for courses, navigation configurations, and form payloads; avoid `any`. |
| **Styling** | **Tailwind CSS** | Utility-first styling with configured brand tokens (`#F66207` Orange, `#0A117B` Blue, and Slate neutrals). |
| **Icons** | **Lucide React** | Modern, lightweight, accessible SVG icon set. |
| **Form Management** | **React Hook Form + Zod** | Client-side validation schema ensuring robust validation and user feedback. |
| **Backend / Form Endpoint** | **Next.js Server Action / API Route** | Direct email routing to `info@symbraz.com` with zero database overhead. |
| **External Workflows** | **KoboToolbox & Google Forms** | Direct external routing for training registration and mentor applications. |
| **Deployment** | **Vercel / Cloudflare Pages** | Global CDN edge caching, automatic SSL, fast performance. |

---

## 2. Phased Development Roadmap

```mermaid
flowchart LR
    Phase1["Phase 1: Setup & Design Tokens"] --> Phase2["Phase 2: Global Shell & Home Page"]
    Phase2 --> Phase3["Phase 3: Catalogues & External Registration"]
    Phase3 --> Phase4["Phase 4: Mentors, Teasers & Partnerships"]
    Phase4 --> Phase5["Phase 5: Insights, Contact & Legal"]
    Phase5 --> Phase6["Phase 6: QA, Optimization & Launch"]
```

### Phase 1: Foundation & Theme Configuration
> *Note: Next.js initialization and package installation must occur only upon explicit user instruction.*
- [ ] Initialize repository with Next.js (App Router) + TypeScript + Tailwind CSS.
- [ ] Configure Tailwind theme tokens matching `FRD.md` Section 3.2:
  - `brand-orange`: `#F66207` (hover: `#DF5404`, tint: `#FFF7ED`)
  - `brand-blue`: `#0A117B` (dark: `#060A4A`, tint: `#EEF2FF`)
  - Slate neutrals: `#0F172A`, `#475569`, `#E2E8F0`, `#F8FAFC`
- [ ] Configure typography: Headings (*Plus Jakarta Sans* / *Outfit*), Body (*Inter*).
- [ ] Create core atomic UI components: `Button`, `Card`, `Badge` (with 5 cohort statuses), `Input`, `Textarea`, `Select`, `Container`, `SectionHeader`.

### Phase 2: Global Shell & Homepage
- [ ] Build responsive Header & Navbar with desktop links and mobile slide-out drawer (`< 1024px`).
  - Primary links: Home, About, Services, Training, Corporate, Mentors, Partnerships, Insights, Contact.
  - Teaser link: Foundation (`/foundation` or Coming Soon state).
  - Header Action CTA: `#F66207` Orange button `Explore Training` (`/training`).
- [ ] Build Global Footer with 4 columns, quick links, physical address, direct phone/WhatsApp (`+2348122222060`), email (`info@symbraz.com`), and all 4 official social media links.
- [ ] Build complete Home page (`/`) with 9 sequential sections matching `FRD.md` Section 7:
  1. Hero section with triple CTAs
  2. Narrative introduction
  3. "What We Do" (5 core capability pillars)
  4. Technology Areas (13-track interactive focus grid)
  5. "Why Choose Symbraz Global" (6 value pillars)
  6. 4-Stage Learning Approach (*Learn. Apply. Grow.*)
  7. Corporate Training spotlight banner
  8. Partnerships spotlight banner
  9. Final dual conversion banner

### Phase 3: Brand & Service Catalogues
- [ ] Build **About Us** (`/about`): Narrative, Mission, Vision, 6 Core Values, Operating Philosophy.
- [ ] Build **Services** (`/services`): Detailed breakdown of all 5 capability pillars.
- [ ] Build **Technology Training** (`/training`):
  - 13 Technology tracks with course cards, prerequisites, objectives, and curriculum outlines.
  - 5 Cohort status indicators (`Registration Open`, `Coming Soon`, `Registration Closed`, `Ongoing`, `Completed`).
  - Dynamic programme details template (`/training/[slug]`).
  - **KoboToolbox Registration Integration:** Centralized constant linking directly to `https://ee.kobotoolbox.org/x/5U6ic82C` in a new tab. *(Strictly do not build an internal registration system or KoboToolbox API integration).*
- [ ] Build **Corporate Training** (`/corporate`):
  - 11 Corporate focus tracks & 7 delivery formats.
  - Client profile segments.
  - 4-step organizational engagement process.
  - Corporate training inquiry mechanism dispatching to `info@symbraz.com`.

### Phase 4: Network, Community & Teaser Pages
- [ ] Build **Become a Mentor** (`/mentors`):
  - Value proposition, perks, and 12 mentorship focus areas.
  - Outlined form fields for applicant preparation.
  - **Google Forms Application Integration:** Direct external action linking to `https://forms.gle/YW4hGBoW7YH5iUSZ7` in a new tab. *(Strictly no duplicate internal form or database).*
- [ ] Build **Strategic Partnerships** (`/partnerships`):
  - 6 partnership models and inquiry trigger routing to `/contact?type=Partnership`.
- [ ] Build **Symbraz Orbit Teaser** (`/orbit`):
  - Brand-aligned Coming Soon teaser splash for the upcoming digital product line.
- [ ] Build **Symbraz Global Foundation Teaser** (`/foundation`):
  - Simple Coming Soon page for the non-profit arm using only confirmed company information without invented missions, programmes, or achievements.
- [ ] Build **Careers** (`/careers`):
  - Opportunity categories, role card specifications, and default talent submission invitation to `info@symbraz.com`.

### Phase 5: Insights, Contact & Legal Compliance
- [ ] Build **Insights & News** (`/insights`):
  - Topic categories, article card grid, article detail template (`/insights/[slug]`), and newsletter subscription component.
- [ ] Build **Contact Us** (`/contact`):
  - Physical office location (Hafsat Plaza, Constitution Road, Kaduna North).
  - Direct telephone and WhatsApp click-to-chat integration (`https://wa.me/2348122222060`).
  - Structured 9-category enquiry form with real-time validation and honeypot anti-spam.
- [ ] Build Legal Pages:
  - `/privacy` (Privacy Policy)
  - `/terms` (Terms of Use)
  - `/cookies` (Cookie Policy with first-visit consent banner)

### Phase 6: QA, Optimization & Launch
- [ ] Full responsiveness audit across mobile (320px+), tablet, and desktop viewports.
- [ ] Verify all external destination links:
  - KoboToolbox: `https://ee.kobotoolbox.org/x/5U6ic82C`
  - Google Forms: `https://forms.gle/YW4hGBoW7YH5iUSZ7`
  - WhatsApp: `https://wa.me/2348122222060`
  - Official social profiles:
    - LinkedIn: `https://www.linkedin.com/company/symbraz-global/`
    - Instagram: `https://www.instagram.com/symbrazglobal/`
    - X (Twitter): `https://x.com/SymbrazGlobal`
    - Facebook: `https://www.facebook.com/profile.php?id=61594571930722`
- [ ] Verify contact form email dispatch to `info@symbraz.com` (upon mailbox activation).
- [ ] Open Graph metadata, semantic HTML hierarchy, and dynamic sitemap generation.
- [ ] Lighthouse audit targeting 90+ across Performance, Accessibility, Best Practices, and SEO.

---

## 3. Form Handling & External Workflow Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                        USER ACTION CHANNELS                            │
└────────────────────────────────────────────────────────────────────────┘
          │                                  │                   │
  [Training Register]              [Mentor Application]     [Contact / Corporate]
          │                                  │                   │
          ▼                                  ▼                   ▼
   KoboToolbox Portal                 Google Forms Portal   On-Site Next.js Form
 (https://ee.kobotoolbox.org/       (https://forms.gle/     (React Hook Form +
         x/5U6ic82C)                  YW4hGBoW7YH5iUSZ7)           Zod)
          │                                  │                   │
   [Opens New Tab]                    [Opens New Tab]            ▼
                                                            Honeypot Check
                                                                 │
                                                                 ▼
                                                            Server Action / API
                                                                 │
                                                                 ▼
                                                            Dispatches Email to
                                                             info@symbraz.com
```

---

## 4. Scope Protection & Hard Boundaries Checklist

Before and during development, the team must strictly ensure:
- [x] **No User Authentication or Accounts:** No sign-in, cookies, sessions, or dashboards.
- [x] **No Learning Management System (LMS):** No student course portals, video players, or quizzes.
- [x] **No Payment Gateways:** No Stripe, Paystack, or on-site checkout.
- [x] **No Duplicate Mentor Application Form:** Mentor submissions redirect strictly to the confirmed Google Form (`https://forms.gle/YW4hGBoW7YH5iUSZ7`). No internal forms, CV upload, endpoint, or database.
- [x] **No Internal Training Registration System or API Integration:** Registration buttons link directly to the official external KoboToolbox portal (`https://ee.kobotoolbox.org/x/5U6ic82C`).
- [x] **No Orbit SaaS Application Build:** Orbit is strictly a Coming Soon teaser.
- [x] **No Foundation Website Build:** Foundation is strictly a simple Coming Soon teaser page (`/foundation`) using only confirmed company information.
- [x] **No Unrequested Databases:** No Prisma, TypeORM, MongoDB, or SQL schema additions.
- [x] **Zero Content Fabrication:** Only company-provided copy from `FRD.md`.
