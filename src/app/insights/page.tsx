import { createPageMetadata } from "@/lib/metadata";
import { Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Insights — /insights
 * FRD §13 | CONTENT_SPEC §9 — LANDING page only: approved hero, the 10
 * approved content categories, and the approved empty state.
 *
 * Deliberately NOT included (no approved content or infrastructure yet):
 * articles / sample cards / authors / dates / reading times / excerpts /
 * images, article detail routes (/insights/[slug]), share buttons, the
 * newsletter form, email collection, search, filtering or pagination.
 * When real articles exist, list them in the empty-state section and use the
 * Badge "category" pill on each article card.
 */

const HERO = {
  title: "Insights, Ideas and Updates",
  description:
    "Explore insights, educational resources, technology updates and company news from Symbraz Global. Our content is designed to encourage learning, share knowledge and provide useful information on technology, digital skills, professional development and organisational growth.",
} as const;

/** Meta description: first sentence of the approved intro, verbatim. */
const META_DESCRIPTION =
  "Explore insights, educational resources, technology updates and company news from Symbraz Global.";

/** FRD §13.1 label for the category list. */
const CATEGORIES_HEADING = "Content Categories";

/** The 10 approved categories (FRD §13.1 / CONTENT_SPEC §9). Names only. */
const CATEGORIES: readonly string[] = [
  "Technology",
  "Artificial Intelligence",
  "Data Science and Analytics",
  "Software Development",
  "Digital Skills",
  "Corporate Training",
  "Professional Development",
  "Company News",
  "Events and Programmes",
  "Industry Insights",
];

/** Approved empty-state message — shown while no articles exist. */
const EMPTY_STATE = "No articles have been published yet.";

export const metadata = createPageMetadata({
  title: HERO.title,
  description: META_DESCRIPTION,
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero title={HERO.title} description={HERO.description} />

      {/* 2. Content categories — always visible, even with no articles */}
      <section
        aria-label={CATEGORIES_HEADING}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={CATEGORIES_HEADING} />
          </Reveal>

          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5"
          >
            {CATEGORIES.map((category, index) => (
              <Reveal
                as="li"
                key={category}
                delay={(index % 5) * 60}
                className="flex"
              >
                <Card
                  accent={index % 2 === 0 ? "orange" : "blue"}
                  className="flex w-full items-center p-5"
                >
                  <h3 className="text-base font-semibold leading-snug text-[#0A117B]">
                    {category}
                  </h3>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Articles — approved empty state (no articles exist yet) */}
      <section aria-label="Articles" className="bg-white py-16 lg:py-24">
        <Container size="md">
          <Reveal>
            <div className="mx-auto flex max-w-xl items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-8 text-center">
              <Info
                size={22}
                className="shrink-0 text-[#0A117B]"
                aria-hidden="true"
              />
              <p className="text-lg font-medium text-[#0F172A]">{EMPTY_STATE}</p>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
