/**
 * Strategic Partnerships page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §7 (mirrors FRD §11 / PRD §5.8).
 * Do NOT add partner names, logos, statistics, testimonials or case studies —
 * none exist in the approved documentation.
 *
 * Enquiry channels
 * ----------------
 * Live channels are WhatsApp and phone (existing constants), following the
 * Training and Corporate page pattern. The approved Contact CTA
 * (`Discuss a Partnership` -> /contact?type=Partnership) is stored here but NOT
 * rendered until `contact.live` is true. Keep it false until the /contact page
 * exists (Phase 5) and the Privacy Policy is published.
 */

import {
  Cpu,
  GraduationCap,
  Building2,
  Briefcase,
  BookOpen,
  Users,
  type LucideIcon,
} from "lucide-react";

export const PARTNERSHIPS_HERO = {
  title: "Building Partnerships That Create Opportunities",
  description:
    "At Symbraz Global, we believe collaboration is essential to expanding access to technology, knowledge and professional opportunities. We welcome partnerships with organisations, institutions, businesses, technology companies, development organisations and professionals interested in advancing digital capabilities and sustainable growth.",
} as const;

/** Meta description: first sentence of the approved hero description, verbatim. */
export const PARTNERSHIPS_META_DESCRIPTION =
  "At Symbraz Global, we believe collaboration is essential to expanding access to technology, knowledge and professional opportunities.";

export const PARTNERSHIP_MODELS_HEADING = "Partnership Models";

export interface PartnershipModel {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const PARTNERSHIP_MODELS: readonly PartnershipModel[] = [
  {
    title: "Technology Partnerships",
    description:
      "Collaboration with technology companies, developers and digital service providers.",
    icon: Cpu,
  },
  {
    title: "Training Partnerships",
    description:
      "Working with institutions and organisations to design, deliver and expand technology training programmes.",
    icon: GraduationCap,
  },
  {
    title: "Institutional Partnerships",
    description:
      "Collaborating with educational institutions, government agencies and professional bodies.",
    icon: Building2,
  },
  {
    title: "Corporate Partnerships",
    description:
      "Working with businesses and organisations seeking to strengthen digital capacity.",
    icon: Briefcase,
  },
  {
    title: "Programme Partnerships",
    description:
      "Collaborating on technology education, skills development and professional development initiatives.",
    icon: BookOpen,
  },
  {
    title: "Knowledge and Mentorship Partnerships",
    description:
      "Connecting professionals, experts and mentors with learners and organisations.",
    icon: Users,
  },
];

export const WHY_PARTNER_HEADING = "Why Partner With Symbraz Global?";

export const WHY_PARTNER_BENEFITS: readonly string[] = [
  "Access to technology training and capacity development opportunities.",
  "Opportunities to collaborate on practical programmes.",
  "Knowledge exchange and professional networking.",
  "Joint programme development and delivery.",
  "Opportunities to support digital skills development.",
  "Access to a growing network of professionals and learners.",
];

export const PARTNERSHIP_CTA = {
  heading: "Discuss a Partnership",
  description: "Contact our team to initiate a collaboration discussion.",
  whatsappLabel: "Enquire on WhatsApp",
  /** Approved CTA (CONTENT_SPEC §7). Rendered only when `live` is true. */
  contact: {
    label: "Discuss a Partnership",
    href: "/contact?type=Partnership",
    live: false,
  },
} as const;
