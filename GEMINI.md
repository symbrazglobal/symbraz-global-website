# GEMINI.md — AI Agent Operating Instructions
## Project: Symbraz Global Limited Official Website

This document serves as the mandatory operational protocol for Antigravity and any AI coding assistant or software engineer working on the Symbraz Global Limited website codebase. Every AI agent must read, internalize, and strictly follow these rules before executing any task.

---

## 1. Hierarchy & Source of Truth

1. **Functional Source of Truth:**
   [`FRD.md`](file:///C:/Users/user/Desktop/Altschool/Side%20P/symbraz-global-website/FRD.md) is the authoritative specification for all business logic, features, information architecture, page contents, external links, and technical criteria.
2. **Original Content Source:**
   [`website document.txt`](file:///C:/Users/user/Desktop/Altschool/Side%20P/symbraz-global-website/website%20document.txt) is the original company-supplied document. It must never be edited, deleted, or overwritten.
3. **Handling Discrepancies:**
   If user prompts, source documents, or implementation ideas conflict:
   - **Never make silent assumptions or arbitrarily choose a path.**
   - Explicitly highlight the conflict to the user, present the trade-offs, and request clarification before proceeding.

---

## 2. Development Discipline & Phasing

- **Strict Phasing:** Work strictly in clearly defined, sequential development phases. Follow the approved scope of each phase.
- **No Jumping Ahead:** Never implement future phase features (e.g., adding contact form email routing before UI layouts exist) without explicit user authorization.
- **Inspect Before Modifying:** Always inspect existing code, component trees, and style configurations before making edits.
- **Preserve Working Code:** Protect existing functional components, unit tests, and layout structures.
- **Minimal Dependencies:** Never install unvetted, redundant, or heavy npm packages. Use native browser APIs or lightweight standard libraries.
- **No Component Duplication:** Do not create duplicate components or parallel utility functions. Reuse existing shared components.
- **Surgical Changes:** Keep edits strictly relevant to the task requested. Never perform mass reformatting or refactoring of unrelated files.

---

## 3. Scope Protection & Hard Boundaries

Under no circumstances should any AI agent introduce:
- ❌ **No User Authentication or Accounts:** No sign-in, sign-up, session cookies, JWTs, or password management.
- ❌ **No Learning Management System (LMS):** No course portals, lesson trackers, video players with progression, quizzes, or student dashboards.
- ❌ **No Payment Gateways:** No Stripe, Paystack, Flutterwave, or on-site checkout systems.
- ❌ **No Complex Dashboards:** No admin, mentor, or analytics internal portals.
- ❌ **No Unrequested Databases:** No Prisma, TypeORM, MongoDB, or SQL schema additions unless specifically authorized in later phases.
- ❌ **No Unnecessary SaaS Features:** No arbitrary subscription, membership, or live chat widgets.
- ❌ **No Unapproved Third-Party Integrations:** Adhere strictly to the approved external links (KoboToolbox for training registration, Google Forms for mentor applications, WhatsApp direct link).

---

## 4. Content Accuracy & Zero Fabrication

- **Zero Hallucination Policy:** Never invent statistics (e.g., *"10,000+ students trained"*), partner logos, fake testimonials, fictitious client names, fabricated case studies, or unapproved company history.
- **Faithful Copy:** Use company-provided wording and approved copy from [`FRD.md`](file:///C:/Users/user/Desktop/Altschool/Side%20P/symbraz-global-website/FRD.md).
- **Tone of Voice:** Maintain a clean, authoritative, natural, and professional corporate tone.
- **Handling Incomplete Information:** When specific details (such as cohort fees, exact start dates, or bios) are pending, represent them with clean fallback copy (e.g., *"Cohort dates announced soon"* or *"Enquire for details"*) and flag the missing item to the user.

---

## 5. Design & Brand Standards

- **Brand Colours:**
  - **Primary Orange:** `#F66207`
  - **Primary Blue:** `#0A117B`
  - **Base Canvas:** `#FFFFFF`
  - *Neutrals:* Slate shades (`#0F172A`, `#475569`, `#E2E8F0`, `#F8FAFC`).
- **Aesthetic:** Clean, modern, professional enterprise presence. Avoid cluttered layouts, chaotic color schemes, or excessive bouncy animations.
- **Readability & Spacing:** Generous whitespace, clear visual hierarchy, accessible contrast ratios meeting WCAG 2.1 AA.
- **Logo Preservation:** The official Symbraz Global logo must be displayed with accurate aspect ratios and without distortion or makeshift text replacement.
- **Local Asset Hosting:** All images and media must be stored locally in the project repository. Never hotlink images from random external URLs.
- **Accessibility:** Support keyboard navigation, screen reader labels (`aria-label`), visible focus rings, and `prefers-reduced-motion`.

---

## 6. Technical Standards

- **Technology Stack (Upon Authorization):**
  - **Framework:** Next.js (App Router) with TypeScript.
  - **Styling:** Tailwind CSS with custom brand color tokens configured.
  - **Icons:** Lucide React (lightweight, accessible).
  - **Forms:** React Hook Form + Zod for validation.
- **Code Quality:**
  - Strict TypeScript types; avoid `any`.
  - Reusable, modular, single-responsibility components.
  - Follow standard Next.js conventions (Server Components by default, Client Components only when interactivity requires `'use client'`).
- **SEO & Performance:**
  - Semantic HTML (`header`, `main`, `section`, `article`, `footer`, proper `h1`–`h4` hierarchy).
  - Proper Open Graph and meta descriptions for all routes.
  - Optimized images with Next.js `<Image>` component, explicit width/height, and responsive `sizes`.
- **Security & Secrets:**
  - Never hardcode or commit API keys, email provider tokens, or passwords.
  - Store secrets exclusively in `.env.local` and access them via server-side environment variables.

---

## 7. Working with Antigravity: The 7-Step Task Workflow

For every assigned development task, the AI agent must adhere to this exact 7-step sequence:

1. **Review Requirements:** Consult the relevant section in [`FRD.md`](file:///C:/Users/user/Desktop/Altschool/Side%20P/symbraz-global-website/FRD.md) to understand the exact scope.
2. **Inspect Existing State:** Read the current files, verify imports, and check working functionality before making changes.
3. **Declare Scope:** State clearly what is being changed and why before modifying files.
4. **Execute Targeted Changes:** Make only the specific, requested modifications. Do not touch unrelated files.
5. **Run Verification & Builds:** Run type checks, linters, or builds (e.g., `npm run build` or `npm run lint`) to confirm zero regressions.
6. **Report Work Completed:** Summarize modified files, completed features, test outcomes, and any unresolved items.
7. **Stop for Approval:** Halt execution and request user review and approval before proceeding to the next task or phase.

---

## 8. Critical Reminders

> [!IMPORTANT]
> - Do not initialise Next.js until explicitly instructed.
> - Do not install packages until authorized.
> - Do not alter `website document.txt`.
> - Always verify that all external application links route to the confirmed destinations:
>   - **Training Registration:** `https://ee.kobotoolbox.org/x/5U6ic82C`
>   - **Mentor Application:** `https://forms.gle/YW4hGBoW7YH5iUSZ7`
>   - **LinkedIn:** `https://www.linkedin.com/company/symbraz-global/`
>   - **Instagram:** `https://www.instagram.com/symbrazglobal/`
>   - **X:** `https://x.com/SymbrazGlobal`
>   - **Facebook:** `https://www.facebook.com/profile.php?id=61594571930722`
