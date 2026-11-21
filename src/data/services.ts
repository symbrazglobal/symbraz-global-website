/**
 * Services page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §3. Where FRD §8.1 wording differs,
 * CONTENT_SPEC overview text is used (approved decision).
 *
 * CTA availability
 * ----------------
 * Every module keeps its approved CTA label and destination, but a button is
 * only rendered when `live` is true — so the page never links to a route that
 * does not exist yet. Flip a flag to `true` in the same change that ships its
 * destination page:
 *   - technology-training          -> /training      (Phase 3b — ENABLED)
 *   - corporate-training           -> /corporate     (Phase 3c-1 — ENABLED)
 *   - professional-mentor-network  -> /mentors       (Phase 4a — ENABLED)
 *   - technology-solutions         -> /contact       (Phase 3c, Contact page)
 *   - strategic-partnerships       -> /partnerships  (Phase 4b — ENABLED)
 */

import {
  GraduationCap,
  Building2,
  Users,
  Lightbulb,
  Handshake,
  type LucideIcon,
} from "lucide-react";

export const SERVICES_HERO = {
  title: "Our Services",
  description:
    "Symbraz Global provides technology training, corporate capacity development and professional collaboration services designed to support individuals and organisations.",
} as const;

export interface ServiceModule {
  /** Anchor id (e.g. /services#technology-solutions) */
  id: string;
  title: string;
  overview: string;
  icon: LucideIcon;
  /** Approved CTA — rendered only when `live` is true */
  cta: { label: string; href: string };
  live: boolean;
}

export const SERVICE_MODULES: readonly ServiceModule[] = [
  {
    id: "technology-training",
    title: "Technology Training",
    overview:
      "We deliver practical technology training programmes that help individuals develop relevant digital skills and build professional capabilities across 13 technology domains.",
    icon: GraduationCap,
    cta: { label: "Explore Technology Training", href: "/training" },
    live: true,
  },
  {
    id: "corporate-training",
    title: "Corporate Training",
    overview:
      "We design customised technology training and capacity development programmes for organisations seeking to strengthen workforce capabilities. Our corporate programmes are adapted to organisational goals, industry requirements, workforce needs and operational priorities.",
    icon: Building2,
    cta: { label: "Request Corporate Training", href: "/corporate" },
    live: true,
  },
  {
    id: "professional-mentor-network",
    title: "Professional Mentor Network",
    overview:
      "We connect individuals with experienced professionals who provide mentorship, career guidance, technical knowledge and professional development support.",
    icon: Users,
    cta: { label: "Become a Mentor", href: "/mentors" },
    live: true,
  },
  {
    id: "technology-solutions",
    title: "Technology Solutions",
    overview:
      "We explore and develop technology-driven solutions that address practical challenges and support improved organisational processes, productivity and digital transformation.",
    icon: Lightbulb,
    cta: { label: "Contact Our Team", href: "/contact" },
    live: false,
  },
  {
    id: "strategic-partnerships",
    title: "Strategic Partnerships",
    overview:
      "We collaborate with organisations, institutions, businesses and professionals to create opportunities for knowledge exchange, training delivery, innovation and sustainable growth.",
    icon: Handshake,
    cta: { label: "Explore Partnerships", href: "/partnerships" },
    live: true,
  },
];
