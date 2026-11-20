/**
 * Corporate Training page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §5 (mirrors FRD §9).
 * The documentation provides NAMES ONLY for the focus tracks — do not add
 * track descriptions, client names, statistics, testimonials or logos.
 *
 * Enquiry channels
 * ----------------
 * Live channels are WhatsApp and phone (existing constants), following the
 * Training page pattern. The Contact-form CTA is stored here but NOT rendered
 * until `contact.live` is true. It must stay false until the /contact page
 * exists AND the Privacy Policy is published (forms collect personal data).
 * No in-page corporate form is built in this milestone.
 */

export const CORPORATE_HERO = {
  title: "Corporate Training and Digital Capacity Development",
  tagline: "Equip Your Workforce for the Digital Future.",
  description:
    "Technology continues to transform how organisations operate. Symbraz Global works with organisations to design and deliver customised technology training programmes based on their workforce requirements, institutional objectives and operational needs. Our approach focuses on practical learning and relevant technology applications that support organisational development.",
} as const;

/** Meta description: first two sentences of the approved hero description, verbatim. */
export const CORPORATE_META_DESCRIPTION =
  "Technology continues to transform how organisations operate. Symbraz Global works with organisations to design and deliver customised technology training programmes based on their workforce requirements, institutional objectives and operational needs.";

export const FOCUS_TRACKS_HEADING = "Corporate Training Focus Tracks";

export const CORPORATE_FOCUS_TRACKS: readonly string[] = [
  "Data Analytics and Data Management",
  "Data Science",
  "Artificial Intelligence",
  "AI Agents and Automation",
  "Machine Learning",
  "Software Development",
  "Digital Transformation",
  "Digital Data Collection",
  "Generative AI and Workplace Productivity",
  "Cloud Technology",
  "Digital Tools and Collaboration",
];

export const DELIVERY_FORMATS_HEADING = "Delivery Formats";

export const DELIVERY_FORMATS: readonly string[] = [
  "Physical classroom training",
  "Virtual training",
  "Hybrid training",
  "In-house organisational training",
  "Workshops and bootcamps",
  "Short professional development programmes",
  "Customised capacity development programmes",
];

export const CLIENT_PROFILES_HEADING = "Who We Work With";

export const CLIENT_PROFILES: readonly string[] = [
  "Private companies",
  "Government institutions",
  "Non-governmental organisations (NGOs)",
  "Development organisations",
  "Educational institutions",
  "Startups and technology companies",
  "Professional associations",
  "Public and private sector teams",
];

export const ENGAGEMENT_PROCESS_HEADING = "4-Step Corporate Engagement Process";

export const ENGAGEMENT_STEPS: readonly { title: string; description: string }[] = [
  {
    title: "Understand Your Needs",
    description:
      "We engage with your organisation to understand its goals, workforce requirements and training needs.",
  },
  {
    title: "Design the Programme",
    description:
      "We develop a customised training plan based on the organisation's needs.",
  },
  {
    title: "Deliver the Training",
    description:
      "We deliver the programme through an agreed training format and schedule.",
  },
  {
    title: "Review and Evaluate",
    description:
      "We assess learning outcomes and gather feedback to support continuous improvement.",
  },
];

export const CORPORATE_ENQUIRY = {
  heading: "Build a More Capable Workforce",
  prompt:
    "Tell us about your organisation and the skills your workforce needs. Our team will work with you to explore a suitable training programme.",
  whatsappLabel: "Enquire on WhatsApp",
  /** Approved CTA label (CONTENT_SPEC §5). Rendered only when `live` is true. */
  contact: {
    label: "Submit Corporate Training Enquiry",
    href: "/contact?type=Corporate+Training",
    live: false,
  },
} as const;
