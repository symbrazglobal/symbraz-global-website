/**
 * About Us page content — approved copy only.
 *
 * Source of truth: docs/CONTENT_SPEC.md §2 (and FRD §5 / PRD §5.3).
 * Do NOT add statistics, history, achievements or leadership/team profiles
 * (team bios are still pending stakeholder confirmation — FRD §20).
 */

import {
  Lightbulb,
  Target,
  ShieldCheck,
  Handshake,
  TrendingUp,
  Leaf,
  type LucideIcon,
} from "lucide-react";

export const ABOUT_HERO = {
  title: "About Symbraz Global",
  tagline: "Building Digital Capabilities. Creating Opportunities.",
} as const;

export const ABOUT_NARRATIVE: readonly string[] = [
  "Symbraz Global is a technology and capacity development company focused on empowering individuals and organisations through practical technology education, corporate training and professional collaboration.",
  "We recognise the importance of digital capabilities in today's economy. Our work focuses on making relevant technology knowledge more accessible while helping organisations develop the skills and systems required to respond to changing technological demands.",
  "Through structured training programmes, customised organisational development and professional networks, we support individuals and institutions as they pursue growth and innovation.",
];

export const MISSION =
  "To develop digital capabilities and strengthen organisational capacity through practical technology education, professional collaboration and innovative solutions.";

export const VISION =
  "To become a globally recognised technology and capacity development company advancing digital skills, innovation and sustainable growth.";

export interface CoreValue {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const CORE_VALUES: readonly CoreValue[] = [
  {
    title: "Innovation",
    description:
      "We encourage new ideas, continuous improvement and practical approaches to solving problems.",
    icon: Lightbulb,
  },
  {
    title: "Excellence",
    description:
      "We uphold professional standards in our programmes, services and partnerships.",
    icon: Target,
  },
  {
    title: "Integrity",
    description:
      "We value honesty, transparency, accountability and responsible conduct.",
    icon: ShieldCheck,
  },
  {
    title: "Collaboration",
    description:
      "We believe meaningful progress comes through knowledge sharing and strategic partnerships.",
    icon: Handshake,
  },
  {
    title: "Growth",
    description:
      "We support continuous learning, professional development and organisational improvement.",
    icon: TrendingUp,
  },
  {
    title: "Sustainability",
    description:
      "We promote solutions and capacity development approaches that support long-term value.",
    icon: Leaf,
  },
];

export const OPERATING_PHILOSOPHY: readonly string[] = [
  "We believe technology creates greater value when people have the knowledge and capabilities to use it effectively.",
  "Our work therefore focuses on connecting technology, skills and systems to create opportunities for individuals, organisations and communities.",
];
