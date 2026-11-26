import { createPageMetadata } from "@/lib/metadata";
import { Info, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/constants";
import {
  CAREERS_HERO,
  CAREERS_META_DESCRIPTION,
  CAREER_CATEGORIES_HEADING,
  CAREER_CATEGORIES,
  NO_VACANCIES_NOTICE,
  TALENT_INVITATION,
} from "@/data/careers";

export const metadata = createPageMetadata({
  title: "Careers",
  description: CAREERS_META_DESCRIPTION,
  path: "/careers",
});

/**
 * Careers — /careers
 * FRD §14 | CONTENT_SPEC §10 — static page, approved copy only.
 *
 * No vacancies exist: no job cards, role renderer, deadlines or recruitment
 * details (deferred until real vacancies exist). The talent invitation is
 * gated by `TALENT_INVITATION.live` (currently false — see src/data/careers.ts);
 * while false it is not rendered and the email address appears nowhere on
 * this page (it is only referenced inside the gated block below).
 */
export default function CareersPage() {
  const talentLive = TALENT_INVITATION.live;

  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero
        title={CAREERS_HERO.title}
        description={CAREERS_HERO.description}
      />

      {/* 2. Employment & Collaboration Categories (names only) + vacancy notice */}
      <section
        aria-label={CAREER_CATEGORIES_HEADING}
        className={[
          "bg-[#F8FAFC] py-16 lg:py-24",
          talentLive ? "border-b border-[#E2E8F0]" : "",
        ].join(" ")}
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={CAREER_CATEGORIES_HEADING} />
          </Reveal>

          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {CAREER_CATEGORIES.map((category, index) => (
              <Reveal
                as="li"
                key={category}
                delay={(index % 3) * 80}
                className="flex"
              >
                <Card
                  accent={index % 2 === 0 ? "orange" : "blue"}
                  className="flex w-full items-center p-5"
                >
                  <h3 className="text-lg font-semibold leading-snug text-[#0A117B]">
                    {category}
                  </h3>
                </Card>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={100}>
            <div className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-5 py-4">
              <Info
                size={20}
                className="shrink-0 text-[#0A117B]"
                aria-hidden="true"
              />
              <p className="text-base font-medium text-[#0F172A]">
                {NO_VACANCIES_NOTICE}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. Talent invitation — entire section hidden until `live` is true */}
      {talentLive && (
        <section
          aria-label={TALENT_INVITATION.heading}
          className="bg-white py-16 lg:py-24"
        >
          <Container size="md">
            <Reveal>
              <Card accent="blue" className="p-8 text-center sm:p-10 lg:p-12">
                <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#0A117B] sm:text-3xl">
                  {TALENT_INVITATION.heading}
                </h2>
                <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#475569]">
                  {TALENT_INVITATION.bodyPrefix}
                  <a
                    href={CONTACT.EMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Email ${CONTACT.EMAIL} (opens in a new tab)`}
                    className="font-semibold text-[#0A117B] underline underline-offset-4 hover:text-[#060A4A]"
                  >
                    {CONTACT.EMAIL}
                  </a>
                  {TALENT_INVITATION.bodySuffix}
                </p>
                <LinkButton
                  href={CONTACT.EMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${TALENT_INVITATION.cta.label} (opens in a new tab)`}
                  variant="secondary"
                  size="lg"
                  leftIcon={<Mail size={18} />}
                >
                  {TALENT_INVITATION.cta.label}
                </LinkButton>
              </Card>
            </Reveal>
          </Container>
        </section>
      )}
    </main>
  );
}
