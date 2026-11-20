/**
 * Become a Mentor page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §6 (mirrors FRD §10).
 *
 * Mentor application (external Google Form)
 * -----------------------------------------
 * The destination is EXTERNAL_LINKS.MENTOR_APPLICATION (src/lib/constants.ts).
 * No internal application form, CV upload or database may be built.
 *
 * `MENTOR_APPLICATION.live` is false for now: enable it only AFTER the Privacy
 * Policy is published and the form's availability is confirmed. While false,
 * the whole Application card is hidden (its copy asks visitors to complete the
 * form, so it must never show without the button).
 *
 * Application form fields are intentionally NOT listed on the page: FRD §10.3
 * and CONTENT_SPEC §6.1 disagree, and the real Google Form has not been
 * verified. When verified, add the list under APPLICATION_FIELDS_HEADING.
 */

export const MENTORS_HERO = {
  title: "Share Your Knowledge. Shape Professional Growth.",
  description:
    "Symbraz Global is building a network of experienced professionals who are committed to sharing knowledge, guiding learners and supporting professional development. We welcome professionals with relevant industry experience and expertise who are interested in mentoring individuals, sharing practical knowledge and contributing to a growing professional community.",
} as const;

/** Meta description: first sentence of the approved hero description, verbatim. */
export const MENTORS_META_DESCRIPTION =
  "Symbraz Global is building a network of experienced professionals who are committed to sharing knowledge, guiding learners and supporting professional development.";

export const MENTOR_BENEFITS_HEADING = "Why Become a Mentor?";

export const MENTOR_BENEFITS: readonly string[] = [
  "Share your professional experience and knowledge.",
  "Support the development of emerging professionals.",
  "Connect with learners and other experienced professionals.",
  "Contribute to technology and professional capacity development.",
  "Expand your professional network.",
  "Participate in knowledge-sharing opportunities.",
];

export const MENTOR_FOCUS_AREAS_HEADING = "Mentorship Focus Areas";

export const MENTOR_FOCUS_AREAS: readonly string[] = [
  "Data Analytics",
  "Data Science",
  "Artificial Intelligence",
  "Machine Learning",
  "Software Development",
  "Web Development",
  "Cloud Technology",
  "Business and Entrepreneurship",
  "Product Management",
  "Digital Transformation",
  "Career Development",
  "Technology Leadership",
];

/** Approved heading for the (not yet displayed) list of application fields. */
export const APPLICATION_FIELDS_HEADING = "What You'll Need to Apply";

export const MENTOR_APPLICATION = {
  heading: "Mentor Application",
  description:
    "Complete the official application form to join the Symbraz Global mentor network.",
  cta: { label: "Apply to Become a Mentor" },
  live: false,
} as const;
