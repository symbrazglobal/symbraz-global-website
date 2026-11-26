import { createPageMetadata } from "@/lib/metadata";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { EXTERNAL_LINKS } from "@/lib/constants";
import {
  MENTORS_HERO,
  MENTORS_META_DESCRIPTION,
  MENTOR_BENEFITS_HEADING,
  MENTOR_BENEFITS,
  MENTOR_FOCUS_AREAS_HEADING,
  MENTOR_FOCUS_AREAS,
  MENTOR_APPLICATION,
} from "@/data/mentors";

export const metadata = createPageMetadata({
  title: "Become a Mentor",
  description: MENTORS_META_DESCRIPTION,
  path: "/mentors",
});

/**
 * Become a Mentor — /mentors
 * FRD §10 | CONTENT_SPEC §6 — static page, approved copy only.
 *
 * Applications go ONLY to the official Google Form (EXTERNAL_LINKS.MENTOR_APPLICATION);
 * there is no internal form or database. The Application card is gated by
 * `MENTOR_APPLICATION.live` (currently false — see src/data/mentors.ts).
 * The application field list is deliberately not shown until verified.
 */
export default function MentorsPage() {
  const applicationLive = MENTOR_APPLICATION.live;

  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero
        title={MENTORS_HERO.title}
        description={MENTORS_HERO.description}
      />

      {/* 2. Why Become a Mentor? — 6 approved benefits */}
      <section
        aria-label={MENTOR_BENEFITS_HEADING}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={MENTOR_BENEFITS_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {MENTOR_BENEFITS.map((benefit, index) => (
              <Reveal
                as="li"
                key={benefit}
                delay={(index % 3) * 80}
                className="flex"
              >
                <Card className="flex w-full items-start gap-4 p-6">
                  <CheckCircle2
                    size={24}
                    className="mt-0.5 shrink-0 text-[#0A117B]"
                    aria-hidden="true"
                  />
                  <p className="text-base font-medium leading-relaxed text-[#0F172A]">
                    {benefit}
                  </p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Mentorship Focus Areas — 12 approved areas (names only) */}
      <section
        aria-label={MENTOR_FOCUS_AREAS_HEADING}
        className={[
          "bg-white py-16 lg:py-24",
          applicationLive ? "border-b border-[#E2E8F0]" : "",
        ].join(" ")}
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={MENTOR_FOCUS_AREAS_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {MENTOR_FOCUS_AREAS.map((area, index) => (
              <Reveal
                as="li"
                key={area}
                delay={(index % 4) * 60}
                className="flex"
              >
                <Card
                  accent={index % 2 === 0 ? "orange" : "blue"}
                  className="flex w-full items-center p-5"
                >
                  <h3 className="text-base font-semibold leading-snug text-[#0A117B]">
                    {area}
                  </h3>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Mentor Application — external Google Form; hidden until `live` is true */}
      {applicationLive && (
        <section
          aria-label={MENTOR_APPLICATION.heading}
          className="bg-[#F8FAFC] py-16 lg:py-24"
        >
          <Container size="md">
            <Reveal>
              <Card accent="blue" className="p-8 text-center sm:p-10 lg:p-12">
                <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#0A117B] sm:text-3xl">
                  {MENTOR_APPLICATION.heading}
                </h2>
                <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#475569]">
                  {MENTOR_APPLICATION.description}
                </p>
                <LinkButton
                  href={EXTERNAL_LINKS.MENTOR_APPLICATION}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                  className="max-sm:px-4"
                  aria-label={`${MENTOR_APPLICATION.cta.label} (opens in a new tab)`}
                  rightIcon={<ExternalLink size={16} />}
                >
                  {MENTOR_APPLICATION.cta.label}
                </LinkButton>
              </Card>
            </Reveal>
          </Container>
        </section>
      )}
    </main>
  );
}
