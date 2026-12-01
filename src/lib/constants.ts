/**
 * Symbraz Global Limited — Centralized Project Constants
 *
 * All external URLs, contact information, and configurable values
 * are stored here. Update this file when any external link changes.
 * Never hardcode these values in individual components.
 */

// ---------------------------------------------------------------------------
// External Application Links
// ---------------------------------------------------------------------------

export const EXTERNAL_LINKS = {
  /**
   * Official training registration form (KoboToolbox).
   * This URL is per-cohort and may be updated each intake cycle.
   * Always open in a new tab with rel="noopener noreferrer".
   */
  TRAINING_REGISTRATION: "https://ee.kobotoolbox.org/x/5U6ic82C",

  /**
   * Official mentor application form (Google Forms).
   * Always open in a new tab with rel="noopener noreferrer".
   * Do NOT duplicate this form internally.
   */
  MENTOR_APPLICATION: "https://forms.gle/YW4hGBoW7YH5iUSZ7",

  /**
   * WhatsApp direct click-to-chat link.
   */
  WHATSAPP: "https://wa.me/2348122222060",

  // Official Social Media Profiles
  LINKEDIN: "https://www.linkedin.com/company/symbraz-global/",
  INSTAGRAM: "https://www.instagram.com/symbrazglobal/",
  TWITTER_X: "https://x.com/SymbrazGlobal",
  FACEBOOK: "https://www.facebook.com/profile.php?id=61594571930722",
} as const;

// ---------------------------------------------------------------------------
// Official Company Contact Information
// ---------------------------------------------------------------------------

export const CONTACT = {
  PHONE: "+2348122222060",
  PHONE_DISPLAY: "+234 812 222 2060",
  /**
   * Official email — mailbox activation in progress prior to public launch.
   * Form dispatch must be tested once the mailbox is confirmed active.
   */
  EMAIL: "info@symbraz.com",
  /**
   * Gmail compose link for the official email (CEO-specified URL). Opening it in
   * a new tab starts a Gmail compose window addressed to EMAIL. Use this for
   * every clickable email reference instead of a mailto: link.
   */
  EMAIL_COMPOSE_URL:
    "https://mail.google.com/mail/?view=cm&fs=1&to=info@symbraz.com",
  ADDRESS: "Hafsat Plaza, Constitution Road, Kaduna North, Nigeria",
  ADDRESS_SHORT: "Kaduna North, Nigeria",
} as const;

// ---------------------------------------------------------------------------
// Brand Identity
// ---------------------------------------------------------------------------

export const BRAND = {
  NAME: "Symbraz Global Limited",
  NAME_SHORT: "Symbraz Global",
  DOMAIN: "https://symbraz.com",
  TAGLINE: "Sustainable Global Partnership.",
  SUPPORTING_MESSAGE: "Systems. Scale. Sustainability.",
  LEARNING_MOTTO: "Learn. Apply. Grow.",
  CENTRAL_NARRATIVE:
    "Symbraz Global develops digital capabilities through practical technology education, corporate training and professional collaboration.",
  COPYRIGHT_YEAR: "2026",
} as const;

// ---------------------------------------------------------------------------
// Official Logo Asset
// ---------------------------------------------------------------------------

/**
 * Official Symbraz Global logo — transparent-padding-trimmed copy of
 * `symbraz_logo (2).png` (original file preserved, untouched).
 * Intrinsic size is 377 x 152 px; always render with `w-auto` and a height
 * class so the aspect ratio is preserved. Used by both Header and Footer.
 */
export const LOGO = {
  SRC: "/images/symbraz-logo-trimmed.png",
  WIDTH: 377,
  HEIGHT: 152,
  ALT: "Symbraz Global Limited",
} as const;

// ---------------------------------------------------------------------------
// Site Navigation Links & Structure
// ---------------------------------------------------------------------------

export interface HeaderNavSubItem {
  label: string;
  href: string;
  isComingSoon?: boolean;
}

export interface HeaderNavGroup {
  label: string;
  items: HeaderNavSubItem[];
}

export interface HeaderNavDirect {
  label: string;
  href: string;
}

export type HeaderNavItem = HeaderNavDirect | HeaderNavGroup;

export function isNavGroup(item: HeaderNavItem): item is HeaderNavGroup {
  return "items" in item && Array.isArray(item.items);
}

/**
 * Grouped navigation structure per FRD §6.1 and IA §2.1.
 * Keeps top-level header concise and spacious:
 *   1. About (Direct)
 *   2. What We Do (Dropdown: Services, Technology Training, Corporate Training)
 *   3. Get Involved (Dropdown: Become a Mentor, Strategic Partnerships, Foundation, Orbit, Careers)
 *   4. Insights (Direct)
 *   5. Contact (Direct)
 */
export const HEADER_NAV: HeaderNavItem[] = [
  {
    label: "About",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
    ],
  },
  {
    label: "What We Do",
    items: [
      { label: "Services", href: "/services" },
      { label: "Technology Training", href: "/training" },
      { label: "Corporate Training", href: "/corporate" },
    ],
  },
  {
    label: "Get Involved",
    items: [
      { label: "Become a Mentor", href: "/mentors" },
      { label: "Strategic Partnerships", href: "/partnerships" },
      { label: "Symbraz Global Foundation", href: "/foundation", isComingSoon: true },
      { label: "Symbraz Orbit", href: "/orbit", isComingSoon: true },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Training", href: "/training" },
  { label: "Corporate", href: "/corporate" },
  { label: "Mentors", href: "/mentors" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Technology Training", href: "/training" },
  { label: "Corporate Training", href: "/corporate" },
  { label: "Become a Mentor", href: "/mentors" },
] as const;

export const FOOTER_ENGAGEMENT_LINKS = [
  { label: "Strategic Partnerships", href: "/partnerships" },
  { label: "Symbraz Global Foundation", href: "/foundation", isComingSoon: true },
  { label: "Symbraz Orbit", href: "/orbit", isComingSoon: true },
  { label: "Insights & News", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
] as const;

// ---------------------------------------------------------------------------
// Technology Training Tracks (13 tracks — FRD §8.2)
// ---------------------------------------------------------------------------

export const TRAINING_TRACKS = [
  {
    id: "data-analytics",
    title: "Data Analytics",
    description:
      "Learn how to collect, organise, analyse and interpret data to support informed decision-making.",
  },
  {
    id: "data-science",
    title: "Data Science",
    description:
      "Develop the knowledge and practical skills required to work with data, apply analytical methods and build data-driven solutions.",
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Understand AI concepts, applications and tools used to solve practical problems across different industries.",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description:
      "Learn how machine learning models work, how to prepare data and how to develop predictive solutions.",
  },
  {
    id: "ai-agents-automation",
    title: "AI Agents and Automation",
    description:
      "Understand how AI agents and automation systems support task execution, workflows and organisational productivity.",
  },
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Build technical skills in designing, developing, testing and maintaining software applications.",
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Learn how to build responsive websites and web applications using relevant web technologies.",
  },
  {
    id: "digital-data-collection",
    title: "Digital Data Collection",
    description:
      "Develop practical skills in digital data collection, survey design, mobile data gathering and field data management.",
  },
  {
    id: "odk-kobotoolbox",
    title: "ODK and KoboToolbox",
    description:
      "Learn how to design digital forms, deploy surveys, collect field data and manage digital data collection workflows using ODK and KoboToolbox.",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    description:
      "Learn how to use generative AI tools for content creation, research, productivity and problem-solving.",
  },
  {
    id: "digital-productivity",
    title: "Digital Productivity",
    description:
      "Develop skills in digital tools and workflows that improve professional efficiency and collaboration.",
  },
  {
    id: "cloud-technology",
    title: "Cloud Technology",
    description:
      "Understand cloud computing concepts, services and infrastructure used to support modern digital systems.",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Develop an understanding of digital security principles, online safety and methods for protecting information systems.",
  },
] as const;

// ---------------------------------------------------------------------------
// Contact Form — Enquiry Types (FRD §15.2)
// ---------------------------------------------------------------------------

export const ENQUIRY_TYPES = [
  "Technology Training",
  "Corporate Training",
  "Mentorship",
  "Partnership",
  "Technology Solutions",
  "Careers",
  "Orbit",
  "General Enquiry",
  "Other",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
