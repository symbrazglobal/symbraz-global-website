/**
 * Careers page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §10 (mirrors FRD §14).
 *
 * Scope decisions (do not reopen without approval):
 *  - NO vacancies, job cards, deadlines, salaries or recruitment details exist,
 *    so none may be added. The role-card structure and renderer (FRD §14.2) are
 *    deliberately DEFERRED until real vacancies exist; no vacancy management.
 *  - NO culture, career-path or application-guideline content: none is supplied.
 *  - No form, backend, database or authentication.
 *
 * Talent invitation (CV by email)
 * -------------------------------
 * `TALENT_INVITATION.live` is false. While false, the ENTIRE invitation section
 * is hidden and the company email address is not shown anywhere on the page.
 * Enable it ONLY when BOTH are true:
 *   1. the company mailbox is confirmed operational, and
 *   2. the Privacy Policy is published.
 * The address itself comes from CONTACT.EMAIL (src/lib/constants.ts) at render
 * time — do not hard-code it here. No mail subject line is used for now.
 */

export const CAREERS_HERO = {
  title: "Build Your Future With Symbraz Global.",
  description:
    "We believe in the value of talent, collaboration and continuous development. Symbraz Global welcomes individuals who are interested in contributing to technology education, organisational development, innovation and professional collaboration. Explore available opportunities to work, learn and grow with us.",
} as const;

/** Meta description: first sentence of the approved hero description, verbatim. */
export const CAREERS_META_DESCRIPTION =
  "We believe in the value of talent, collaboration and continuous development.";

export const CAREER_CATEGORIES_HEADING = "Employment & Collaboration Categories";

/** Category names only — no role descriptions or vacancies. */
export const CAREER_CATEGORIES: readonly string[] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Volunteer",
  "Professional collaboration",
];

/** Approved notice (always shown — it is a statement of current status). */
export const NO_VACANCIES_NOTICE = "There are no open vacancies at the moment.";

export const TALENT_INVITATION = {
  heading: "Share Your CV With Us",
  /** Body is split around the email address so the address renders as a link. */
  bodyPrefix:
    "Professionals who are interested in future opportunities are invited to submit their CV and profile to ",
  bodySuffix: " for future consideration.",
  cta: { label: "Email Your CV" },
  live: false,
} as const;
