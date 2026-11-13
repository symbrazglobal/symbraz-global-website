# Symbraz Global Website

> **Sustainable Global Partnership**  
> Building Digital Capabilities for a Changing World.

---

## 📌 Overview

**Symbraz Global Limited** is a technology and capacity development company committed to equipping individuals and organisations with the knowledge, skills, and capabilities required to thrive in an increasingly digital world.

This repository houses the source code, design assets, and technical documentation for the official **Symbraz Global Website** ([symbraz.com](https://symbraz.com)).

---

## 🎯 Objectives & Scope

The website is designed to:
- **Introduce Symbraz Global** and communicate its core mission, vision, and values.
- **Showcase Core Services**: Technology training, corporate capacity building, mentorship network, and technology solutions.
- **Promote Training Programmes**: Practical, structured courses across key technology domains (Data Analytics, AI/ML, Software Development, ODK/KoboToolbox, Cloud, Cybersecurity, etc.).
- **Drive Inbound Enquiries**: Attract corporate training clients, prospective partners, and mentor applicants.
- **Facilitate Engagements**: Lightweight, accessible forms for Contact, Corporate Training Enquiries, and Mentor Applications.

> **Note on Scope**: At this phase, the website does *not* require an LMS, complex payment gateways, user account systems, or complex dashboards. It is focused on high-performance static/dynamic presentation, clear conversion funnels, and responsive lead generation. The functional authority for all specifications is [`FRD.md`](./FRD.md), governed by [`GEMINI.md`](./GEMINI.md).

---

## 🎨 Brand Identity

| Token | Hex Code | Visual | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand Orange** | `#F66207` | `■` | Primary buttons, active accents, CTA badges |
| **Primary Brand Blue** | `#0A117B` | `■` | Headers, hero sections, primary container fills |
| **Pure White** | `#FFFFFF` | `■` | Clean backgrounds, inverted typography |
| **Dark Neutral (Slate)** | `#0F172A` | `■` | High-contrast body typography, dark section headings |
| **Muted Neutral (Slate)** | `#475569` | `■` | Secondary body text, descriptive subheadings, metadata |
| **Light Surface (Slate)** | `#F8FAFC` | `■` | Alternate section background fills, card surfaces |
| **Border Neutral (Slate)** | `#E2E8F0` | `■` | Structural dividing lines, card borders, input borders |

**Tagline**: *Sustainable Global Partnership.*  
**Supporting Message**: *Systems. Scale. Sustainability.*  
**Learning Approach Motto**: *Learn. Apply. Grow.*

---

## 🗺️ Site Structure & Navigation

```
├── 1. Home (/)
├── 2. About Us (/about)
├── 3. Services (/services)
├── 4. Technology Training (/training)
│   └── Programme Detail Template (/training/:slug)
├── 5. Corporate Training (/corporate)
├── 6. Become a Mentor (/mentors)
├── 7. Partnerships (/partnerships)
├── 8. Symbraz Orbit (/orbit) [Coming Soon]
├── 9. Symbraz Global Foundation (/foundation) [Coming Soon]
├── 10. Insights & News (/insights)
│   └── Article Detail Template (/insights/:slug)
├── 11. Careers (/careers)
├── 12. Contact Us (/contact)
└── Legal
    ├── Privacy Policy (/privacy)
    ├── Terms of Use (/terms)
    └── Cookie Policy (/cookies)
```

---

## 📚 Project Documentation

Detailed project architecture and specifications are documented in the root directory and under [`docs/`](./docs/):

| Document | Purpose |
| :--- | :--- |
| [**FRD (Functional Requirements Document)**](./FRD.md) | **Authoritative functional source of truth** for all features, content, routes, and business logic |
| [**GEMINI (Operating Instructions)**](./GEMINI.md) | Mandatory AI agent operational protocol, scope boundaries, and development discipline |
| [**PRD (Product Requirements Document)**](./docs/PRD.md) | Business goals, user personas, functional & non-functional requirements |
| [**Information Architecture & Routing**](./docs/INFORMATION_ARCHITECTURE.md) | Site map, URL routes, navigation, forms, and conversion paths |
| [**Design System & Brand Guidelines**](./docs/DESIGN_SYSTEM.md) | Color palette, typography, UI components, responsive layout rules |
| [**Content Specification & Copy**](./docs/CONTENT_SPEC.md) | Full section-by-section copy, programme listings, and form schemas |
| [**Technical Roadmap & Setup**](./docs/IMPLEMENTATION_ROADMAP.md) | Recommended tech stack, development phases, deployment, and SEO strategy |

---

## 🛠️ Authorized Tech Stack (Phase 1)

> **Notice**: As specified in `GEMINI.md`, framework initialization and package installation must occur only upon explicit authorization.

- **Framework**: Next.js (App Router) with TypeScript (Server Components by default, Client Components where interactivity requires `'use client'`).
- **Styling**: Tailwind CSS with custom theme extensions for Symbraz brand tokens (`#F66207` Orange, `#0A117B` Blue, and Slate neutrals).
- **Icons**: Lucide React (lightweight, accessible SVG icons).
- **Form Handling**: React Hook Form + Zod (client-side validation schema).
- **Backend / Form Endpoint**: Server Action / API Route dispatching to `info@symbraz.com` (e.g. Resend / Formspree) with honeypot spam protection.
- **External Workflows**:
  - **Training Registration**: Official KoboToolbox Portal (`https://ee.kobotoolbox.org/x/5U6ic82C`).
  - **Mentor Application**: Official Google Form (`https://forms.gle/YW4hGBoW7YH5iUSZ7`).
- **Deployment**: Vercel / Cloudflare Pages.

---

## 📞 Official Contact Info & Channels

- **Domain**: [symbraz.com](https://symbraz.com)
- **Email**: `info@symbraz.com` *(mailbox being activated prior to public launch)*
- **Phone / WhatsApp**: `+2348122222060` ([Direct WhatsApp](https://wa.me/2348122222060))
- **Location**: Hafsat Plaza, Constitution Road, Kaduna North, Nigeria

### Official Social Profiles:
- **LinkedIn**: [symbraz-global](https://www.linkedin.com/company/symbraz-global/)
- **Instagram**: [@symbrazglobal](https://www.instagram.com/symbrazglobal/)
- **X (Twitter)**: [@SymbrazGlobal](https://x.com/SymbrazGlobal)
- **Facebook**: [Symbraz Global Profile](https://www.facebook.com/profile.php?id=61594571930722)

---

## 📄 License

Copyright &copy; 2026 Symbraz Global Limited. All rights reserved.