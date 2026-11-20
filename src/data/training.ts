/**
 * Training page content — approved copy only.
 *
 * Sources: FRD §8.2, docs/CONTENT_SPEC.md §4 (hero, intro, button label),
 * plus the connective copy approved for Phase 3b (registration + enquiry cards).
 *
 * The 13 track names/descriptions live in TRAINING_TRACKS (src/lib/constants.ts);
 * the Kobo registration URL is EXTERNAL_LINKS.TRAINING_REGISTRATION (a single
 * configurable constant — it can change per cohort).
 *
 * Do NOT add prices, dates, durations, formats, certificates, prerequisites,
 * curricula or cohort status badges here until the company supplies them
 * (FRD §20 item 3). Individual training detail pages (/training/[slug]) are
 * explicitly deferred.
 */

export const TRAINING_HERO = {
  title: "Technology Training That Moves You Forward",
  description:
    "Develop practical digital skills through structured technology training programmes designed to support your professional growth. Whether you are starting your technology journey, strengthening your existing skills or exploring emerging technologies, Symbraz Global provides learning opportunities that connect knowledge with practical application.",
  cta: { label: "Explore Available Programmes", href: "#programmes" },
} as const;

/** Meta description: first sentence of the approved intro, verbatim. */
export const TRAINING_META_DESCRIPTION =
  "Develop practical digital skills through structured technology training programmes designed to support your professional growth.";

export const TRAINING_TRACKS_SECTION = {
  heading: "Training Tracks",
  subheading:
    "Our training and capacity development programmes cover relevant and emerging areas of technology.",
} as const;

/**
 * Registration card (official KoboToolbox form).
 * `live`: true  -> card + "Register Now" button are shown.
 *         false -> the whole card is hidden (its copy tells visitors to complete
 *                  the form, so it must not show without the button).
 */
export const TRAINING_REGISTRATION = {
  heading: "Register for Training",
  description:
    "Complete the official registration form to apply for a training cohort.",
  cta: { label: "Register Now" },
  live: true,
} as const;

/**
 * Dates & fees / enquiry card. Interim channels are the confirmed WhatsApp
 * and phone constants. The Contact-form CTA is stored for Phase 3c and is not
 * rendered until `contactLive` is true (the /contact page does not exist yet).
 */
export const TRAINING_ENQUIRY = {
  heading: "Cohort Dates and Fees",
  description: "Cohort dates and training fees are available on enquiry.",
  whatsappLabel: "Enquire on WhatsApp",
  contact: {
    label: "Send an Enquiry",
    href: "/contact?type=Technology+Training",
    live: false,
  },
} as const;
