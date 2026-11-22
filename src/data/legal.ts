/**
 * Legal page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §13 (Privacy Policy), §14 (Terms of Use)
 * and §15 (Cookie Policy). Where the FRD §16 wording is stronger (e.g. an
 * "absolute guarantee" personal data is never sold, "exclusive property"), the
 * softer CONTENT_SPEC wording is used — approved decision.
 *
 * IMPORTANT — NOT YET CLEARED FOR PUBLIC LAUNCH
 * ---------------------------------------------
 * This text is subject to company (and legal) review before public launch.
 * Do NOT add any of the following without explicit company approval:
 *   - effective / last-updated dates
 *   - data-retention periods
 *   - named third-party processors or services (e.g. form or email providers)
 *   - jurisdiction, governing-law or regulatory-compliance claims
 *
 * Third-party references: the Privacy Policy refers to third parties in ONE
 * place only — the generic phrase "relevant service providers". No provider is
 * named. Do not add or remove named providers without approval.
 *
 * Contact email: the `{{email}}` token is replaced at render time with
 * CONTACT.EMAIL (src/lib/constants.ts). The mailbox is still pending
 * operational confirmation — resolve that before launch.
 */

export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: readonly string[] };

export interface LegalDocument {
  title: string;
  /** Meta description: an approved sentence from the document, verbatim. */
  metaDescription: string;
  blocks: readonly LegalBlock[];
}

/** Replaced with CONTACT.EMAIL when rendered (see LegalPage). */
export const EMAIL_TOKEN = "{{email}}";

// ---------------------------------------------------------------------------
// CONTENT_SPEC §13 — Privacy Policy (/privacy)
// ---------------------------------------------------------------------------

export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  metaDescription:
    "Symbraz Global Limited respects the privacy of visitors, learners, applicants, mentors, partners and other individuals who interact with our website.",
  blocks: [
    {
      type: "paragraph",
      text: "Symbraz Global Limited respects the privacy of visitors, learners, applicants, mentors, partners and other individuals who interact with our website.",
    },
    {
      type: "paragraph",
      text: "We collect personal information when individuals submit enquiries, register for training programmes, apply to become mentors, submit career applications or subscribe to our communications.",
    },
    {
      type: "paragraph",
      text: "The information we collect may include names, email addresses, phone numbers, organisation details, professional information and other details voluntarily submitted through our website.",
    },
    { type: "paragraph", text: "We use collected information to:" },
    {
      type: "list",
      items: [
        "Respond to enquiries.",
        "Process training registrations.",
        "Review mentor applications.",
        "Process career applications.",
        "Communicate programme updates.",
        "Manage partnerships.",
        "Improve our services.",
        "Send newsletters where users have subscribed.",
      ],
    },
    {
      type: "paragraph",
      text: "We take appropriate measures to protect personal information against unauthorised access, disclosure, alteration or loss.",
    },
    {
      type: "paragraph",
      text: "We do not sell personal information. Information may be shared with relevant service providers where necessary to operate our website and deliver requested services, subject to appropriate safeguards.",
    },
    {
      type: "paragraph",
      text: "Individuals may contact us to request access to, correction of or other appropriate action concerning their personal information.",
    },
    {
      type: "paragraph",
      text: `For privacy-related enquiries, contact us through our official company email address: ${EMAIL_TOKEN}.`,
    },
  ],
};

// ---------------------------------------------------------------------------
// CONTENT_SPEC §14 — Terms of Use (/terms)
// ---------------------------------------------------------------------------

export const TERMS_OF_USE: LegalDocument = {
  title: "Terms of Use",
  metaDescription:
    "The website provides information about Symbraz Global, its technology training programmes, corporate services, mentorship opportunities, partnerships and related activities.",
  blocks: [
    {
      type: "paragraph",
      text: "Welcome to the Symbraz Global website. By accessing or using this website, you agree to comply with these terms.",
    },
    {
      type: "paragraph",
      text: "The website provides information about Symbraz Global, its technology training programmes, corporate services, mentorship opportunities, partnerships and related activities.",
    },
    {
      type: "paragraph",
      text: "All website content, including text, graphics, logos, designs and other materials, belongs to Symbraz Global Limited or its respective rights holders unless otherwise stated.",
    },
    { type: "paragraph", text: "Visitors agree to:" },
    {
      type: "list",
      items: [
        "Provide accurate information when submitting forms.",
        "Use the website for lawful purposes.",
        "Avoid unauthorised access to website systems.",
        "Respect intellectual property rights.",
        "Avoid activities that disrupt website operations.",
      ],
    },
    {
      type: "paragraph",
      text: "Information about training programmes, fees, schedules and availability is subject to change.",
    },
    {
      type: "paragraph",
      text: "Submitting an enquiry does not automatically guarantee admission, employment, mentorship acceptance or partnership approval.",
    },
    {
      type: "paragraph",
      text: "Symbraz Global reserves the right to update website content, services and these terms where necessary.",
    },
    {
      type: "paragraph",
      text: "For questions concerning these terms, contact Symbraz Global through its official contact channels.",
    },
  ],
};

// ---------------------------------------------------------------------------
// CONTENT_SPEC §15 — Cookie Policy (/cookies)
// The first-visit cookie banner is deliberately NOT part of this content and
// is deferred until cookie behaviour (and any analytics) is agreed.
// ---------------------------------------------------------------------------

export const COOKIE_POLICY: LegalDocument = {
  title: "Cookie Policy",
  metaDescription:
    "The Symbraz Global website may use cookies and similar technologies to improve website functionality, understand visitor interactions and support website performance.",
  blocks: [
    {
      type: "paragraph",
      text: "The Symbraz Global website may use cookies and similar technologies to improve website functionality, understand visitor interactions and support website performance.",
    },
    {
      type: "paragraph",
      text: "Cookies are small files stored on a visitor's device when they access a website.",
    },
    { type: "paragraph", text: "We may use cookies for:" },
    {
      type: "list",
      items: [
        "Website functionality.",
        "User experience improvement.",
        "Website traffic analysis.",
        "Performance monitoring.",
        "Understanding visitor behaviour.",
      ],
    },
    {
      type: "paragraph",
      text: "Visitors should be provided with appropriate information and consent options for cookies where required.",
    },
    {
      type: "paragraph",
      text: "Users can also manage cookies through their browser settings.",
    },
    {
      type: "paragraph",
      text: `For questions about our use of cookies, contact Symbraz Global through the official company email address: ${EMAIL_TOKEN}.`,
    },
  ],
};
