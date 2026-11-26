import { createPageMetadata } from "@/lib/metadata";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT, EXTERNAL_LINKS } from "@/lib/constants";
import {
  CORPORATE_HERO,
  CORPORATE_META_DESCRIPTION,
  FOCUS_TRACKS_HEADING,
  CORPORATE_FOCUS_TRACKS,
  DELIVERY_FORMATS_HEADING,
  DELIVERY_FORMATS,
  CLIENT_PROFILES_HEADING,
  CLIENT_PROFILES,
  ENGAGEMENT_PROCESS_HEADING,
  ENGAGEMENT_STEPS,
  CORPORATE_ENQUIRY,
} from "@/data/corporate";

export const metadata = createPageMetadata({
  title: "Corporate Training",
  description: CORPORATE_META_DESCRIPTION,
  path: "/corporate",
});

/**
 * Corporate Training — /corporate
 * FRD §9 | CONTENT_SPEC §5 — static page, approved copy only.
 *
 * Enquiries: WhatsApp and phone are the live channels (Training page pattern).
 * The Contact-form button is gated by `CORPORATE_ENQUIRY.contact.live` and no
 * in-page form exists yet (Contact + Privacy Policy come first).
 */
export default function CorporatePage() {
  const contactLive = CORPORATE_ENQUIRY.contact.live;

  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero
        title={CORPORATE_HERO.title}
        tagline={CORPORATE_HERO.tagline}
        description={CORPORATE_HERO.description}
      />

      {/* 2. Corporate Training Focus Tracks (names only — no invented descriptions) */}
      <section
        aria-label={FOCUS_TRACKS_HEADING}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={FOCUS_TRACKS_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 flex flex-wrap justify-center gap-4 lg:gap-5"
          >
            {CORPORATE_FOCUS_TRACKS.map((track, index) => (
              <Reveal
                as="li"
                key={track}
                delay={(index % 3) * 80}
                className="flex w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.84rem)]"
              >
                <Card
                  accent={index % 2 === 0 ? "orange" : "blue"}
                  className="flex w-full items-center p-5"
                >
                  <h3 className="text-lg font-semibold leading-snug text-[#0A117B]">
                    {track}
                  </h3>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Delivery Formats */}
      <section
        aria-label={DELIVERY_FORMATS_HEADING}
        className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24"
      >
        <Container size="md">
          <Reveal>
            <SectionHeader title={DELIVERY_FORMATS_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {DELIVERY_FORMATS.map((format, index) => (
              <Reveal
                as="li"
                key={format}
                delay={(index % 2) * 80}
                className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-[#0A117B]"
                  aria-hidden="true"
                />
                <span className="text-base font-medium leading-snug text-[#0F172A]">
                  {format}
                </span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Who We Work With */}
      <section
        aria-label={CLIENT_PROFILES_HEADING}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={CLIENT_PROFILES_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {CLIENT_PROFILES.map((profile, index) => (
              <Reveal
                as="li"
                key={profile}
                delay={(index % 4) * 60}
                className="flex"
              >
                <Card className="flex w-full items-center p-5">
                  <h3 className="text-base font-semibold leading-snug text-[#0A117B]">
                    {profile}
                  </h3>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5. 4-Step Corporate Engagement Process */}
      <section
        aria-label={ENGAGEMENT_PROCESS_HEADING}
        className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={ENGAGEMENT_PROCESS_HEADING} />
          </Reveal>

          <div className="relative mt-14">
            {/* Desktop connector line (decorative) */}
            <div
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-[#E2E8F0] lg:block"
              aria-hidden="true"
            />
            <ol
              role="list"
              className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
            >
              {ENGAGEMENT_STEPS.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={index * 120}
                  className="flex flex-col items-center text-center"
                >
                  <span
                    className={[
                      "relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white text-xl font-bold font-heading",
                      index % 2 === 0
                        ? "border-[#F66207] text-[#F66207]"
                        : "border-[#0A117B] text-[#0A117B]",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <h3 className="mb-2 text-xl font-semibold text-[#0A117B]">
                    {step.title}
                  </h3>
                  <p className="max-w-xs text-base leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 6. Enquiry callout — WhatsApp + phone live; Contact button gated */}
      <section
        aria-label="Corporate training enquiries"
        className="bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="md">
          <Reveal>
            <Card accent="orange" className="p-8 text-center sm:p-10 lg:p-12">
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#0A117B] sm:text-3xl">
                {CORPORATE_ENQUIRY.heading}
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#475569]">
                {CORPORATE_ENQUIRY.prompt}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <LinkButton
                  href={EXTERNAL_LINKS.WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  aria-label={`${CORPORATE_ENQUIRY.whatsappLabel} (opens in a new tab)`}
                  leftIcon={<MessageCircle size={18} />}
                >
                  {CORPORATE_ENQUIRY.whatsappLabel}
                </LinkButton>
                {contactLive && (
                  <LinkButton
                    href={CORPORATE_ENQUIRY.contact.href}
                    variant="secondary"
                    size="lg"
                  >
                    {CORPORATE_ENQUIRY.contact.label}
                  </LinkButton>
                )}
              </div>
              <p className="mt-6">
                <a
                  href={`tel:${CONTACT.PHONE}`}
                  className="inline-flex items-center gap-2 text-base font-semibold text-[#0A117B] underline underline-offset-4 hover:text-[#060A4A]"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>Call {CONTACT.PHONE_DISPLAY}</span>
                </a>
              </p>
            </Card>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
