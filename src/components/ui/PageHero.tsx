/**
 * PageHero — UI Component
 *
 * Shared hero for inner pages (About, Services, and later pages). Light,
 * brand-tinted background with an orange accent bar and a brand-blue H1.
 * Renders the page's single <h1>.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §2 (typography) & §4 (layout)
 * Contrast: blue #0A117B / slate #0F172A / slate #475569 on white — all >= 7:1.
 * Orange is used only for the non-text accent bar.
 */

import type { ReactNode } from "react";
import { Container } from "./Container";

export interface PageHeroProps {
  /** Page title — rendered as the page's only <h1> */
  title: string;
  /** Optional short tagline shown under the title */
  tagline?: string;
  /** Optional introductory paragraph */
  description?: string;
  /** Optional slot below the description, e.g. a hero action button */
  children?: ReactNode;
}

export function PageHero({
  title,
  tagline,
  description,
  children,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-hero-heading"
      className="border-b border-[#E2E8F0] bg-gradient-to-b from-[#EEF2FF]/60 via-white to-white py-16 lg:py-24"
    >
      <Container size="lg">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="mx-auto mb-6 h-1 w-14 rounded-full bg-[#F66207]"
            aria-hidden="true"
          />
          <h1
            id="page-hero-heading"
            className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0A117B] sm:text-4xl lg:text-5xl"
          >
            {title}
          </h1>
          {tagline && (
            <p className="mt-5 text-lg font-semibold text-[#0F172A] sm:text-xl">
              {tagline}
            </p>
          )}
          {description && (
            <p className="mt-5 text-base leading-relaxed text-[#475569] sm:text-lg">
              {description}
            </p>
          )}
          {children && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
