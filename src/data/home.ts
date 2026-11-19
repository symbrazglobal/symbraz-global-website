/**
 * Homepage content data — approved copy only.
 *
 * Source of truth: FRD.md §7 and docs/CONTENT_SPEC.md §1 (1.2 – 1.8).
 * Kept separate from UI code per FRD §18.4 so copy can be updated without
 * touching components. Do NOT add statistics, testimonials, client names or
 * achievements here.
 */

import {
  GraduationCap,
  Building2,
  Users,
  Lightbulb,
  Handshake,
  Brain,
  Cpu,
  Bot,
  Code,
  Globe,
  Database,
  Smartphone,
  ClipboardList,
  Sparkles,
  Workflow,
  Cloud,
  ShieldCheck,
  TrendingUp,
  Target,
  Network,
  BookOpen,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { TRAINING_TRACKS } from "@/lib/constants";

// ---------------------------------------------------------------------------
// 1.2 Narrative Introduction
// ---------------------------------------------------------------------------

export const INTRO = {
  heading: "Building Digital Capabilities for a Changing World",
  paragraphs: [
    "Symbraz Global is a technology and capacity development company committed to equipping individuals and organisations with the knowledge, skills and capabilities required to thrive in an increasingly digital world.",
    "Through practical technology education, customised corporate training and professional collaboration, we help people develop relevant skills and enable organisations to strengthen their digital capabilities.",
    "Our approach combines practical learning, industry knowledge and strategic partnerships to support meaningful professional and organisational growth.",
  ],
  cta: { label: "Learn More About Us", href: "/about" },
} as const;

// ---------------------------------------------------------------------------
// 1.3 What We Do — 5 core capability pillars
// ---------------------------------------------------------------------------

export interface CapabilityPillar {
  title: string;
  description: string;
  cta: { label: string; href: string };
  icon: LucideIcon;
}

export const WHAT_WE_DO: readonly CapabilityPillar[] = [
  {
    title: "Technology Training",
    description:
      "We provide practical, structured technology training that helps individuals develop relevant digital skills, strengthen their technical knowledge and prepare for opportunities in the technology industry.",
    cta: { label: "Explore Training", href: "/training" },
    icon: GraduationCap,
  },
  {
    title: "Corporate Training",
    description:
      "We design and deliver customised technology and digital capacity development programmes to help organisations improve workforce capabilities and adapt to changing technological demands.",
    cta: { label: "Request Corporate Training", href: "/corporate" },
    icon: Building2,
  },
  {
    title: "Professional Mentor Network",
    description:
      "We connect learners and professionals with experienced mentors who provide guidance, knowledge sharing and professional development support.",
    cta: { label: "Become a Mentor", href: "/mentors" },
    icon: Users,
  },
  {
    title: "Technology Solutions",
    description:
      "We explore and develop technology-driven solutions that address practical challenges and support improved productivity, efficiency and digital transformation.",
    cta: { label: "Explore Our Work", href: "/services#technology-solutions" },
    icon: Lightbulb,
  },
  {
    title: "Strategic Partnerships",
    description:
      "We collaborate with organisations, institutions, professionals and development partners to expand access to technology, knowledge and opportunities.",
    cta: { label: "Partner With Us", href: "/partnerships" },
    icon: Handshake,
  },
] as const;

// ---------------------------------------------------------------------------
// 1.4 Technology Areas — 13 focus items (titles come from TRAINING_TRACKS)
// ---------------------------------------------------------------------------

export const TECH_AREAS_SECTION = {
  heading: "Technology Areas We Focus On",
  subheading:
    "Our training and capacity development programmes cover relevant and emerging areas of technology.",
  cta: { label: "Explore All Training Areas", href: "/training" },
} as const;

type TrackId = (typeof TRAINING_TRACKS)[number]["id"];

/** Icon per track. Typed as a full Record so a missing track fails type-check. */
export const TRACK_ICONS: Record<TrackId, LucideIcon> = {
  "data-analytics": TrendingUp,
  "data-science": Database,
  "artificial-intelligence": Brain,
  "machine-learning": Cpu,
  "ai-agents-automation": Bot,
  "software-development": Code,
  "web-development": Globe,
  "digital-data-collection": ClipboardList,
  "odk-kobotoolbox": Smartphone,
  "generative-ai": Sparkles,
  "digital-productivity": Workflow,
  "cloud-technology": Cloud,
  cybersecurity: ShieldCheck,
};

// ---------------------------------------------------------------------------
// 1.5 Why Choose Symbraz Global? — 6 value pillars
// ---------------------------------------------------------------------------

export const WHY_CHOOSE = {
  heading: "Why Choose Symbraz Global?",
  items: [
    {
      title: "Practical Learning",
      description:
        "Our programmes emphasise hands-on learning, practical exercises and real-world applications.",
    },
    {
      title: "Relevant Technology Skills",
      description:
        "We focus on technology areas that support professional development and organisational needs.",
    },
    {
      title: "Industry Knowledge",
      description:
        "Our programmes draw on professional experience and practical industry knowledge.",
    },
    {
      title: "Professional Mentorship",
      description:
        "We promote knowledge sharing and professional guidance through experienced mentors.",
    },
    {
      title: "Flexible Learning",
      description:
        "We support different learning formats to accommodate individuals and organisations.",
    },
    {
      title: "Strategic Collaboration",
      description:
        "We work with partners and professionals to expand opportunities and improve access to technology education.",
    },
  ],
} as const;

export const WHY_CHOOSE_ICONS: readonly LucideIcon[] = [
  Target,
  Compass,
  BookOpen,
  Users,
  Network,
  Handshake,
];

// ---------------------------------------------------------------------------
// 1.6 Our Learning Approach — 4-stage framework
// ---------------------------------------------------------------------------

export const LEARNING_APPROACH = {
  heading: "Our Learning Approach",
  subheading: "Learn. Apply. Grow.",
  stages: [
    {
      title: "Learn",
      description:
        "Build a strong foundation through structured learning sessions, guided instruction and relevant learning materials.",
    },
    {
      title: "Practise",
      description:
        "Apply your knowledge through practical exercises, assignments and real-world projects.",
    },
    {
      title: "Connect",
      description:
        "Engage with professionals, mentors and other learners to exchange knowledge and develop meaningful connections.",
    },
    {
      title: "Grow",
      description:
        "Strengthen your capabilities, build your portfolio and prepare for new professional opportunities.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// 1.7 Dual conversion sections
// ---------------------------------------------------------------------------

export const CORPORATE_SPOTLIGHT = {
  heading: "Build a More Capable Workforce",
  description:
    "Technology continues to change how organisations operate. Equip your workforce with relevant digital capabilities through customised corporate training programmes designed around your organisational needs.",
  cta: { label: "Request Corporate Training", href: "/corporate" },
} as const;

export const PARTNERSHIPS_SPOTLIGHT = {
  heading: "Let's Build Opportunities Together",
  description:
    "We believe collaboration creates opportunities for growth. We welcome partnerships with organisations, institutions, professionals and technology stakeholders interested in advancing digital capabilities and sustainable development.",
  cta: { label: "Become a Partner", href: "/partnerships" },
} as const;

// ---------------------------------------------------------------------------
// 1.8 Final CTA
// ---------------------------------------------------------------------------

export const FINAL_CTA = {
  heading: "Your Next Step Starts With the Right Skills.",
  description:
    "Explore technology training opportunities, strengthen your professional capabilities or work with us to develop your organisation's digital capacity.",
  primary: { label: "Explore Training", href: "/training" },
  secondary: { label: "Contact Us", href: "/contact" },
} as const;
