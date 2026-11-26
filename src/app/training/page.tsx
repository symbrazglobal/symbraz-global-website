import { createPageMetadata } from "@/lib/metadata";
import { ChevronDown, ExternalLink, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LearningApproachSection } from "@/components/home/LearningApproachSection";
import { CONTACT, EXTERNAL_LINKS, TRAINING_TRACKS } from "@/lib/constants";
import { TRACK_ICONS } from "@/data/home";
import {
  TRAINING_HERO,
  TRAINING_META_DESCRIPTION,
  TRAINING_TRACKS_SECTION,
  TRAINING_REGISTRATION,
  TRAINING_ENQUIRY,
} from "@/data/training";

export const metadata = createPageMetadata({
  title: "Technology Training",
  description: TRAINING_META_DESCRIPTION,
  path: "/training",
});

/**
 * Technology Training — /training
 * FRD §8.2 | CONTENT_SPEC §4 — landing page only.
 *
 * Individual programme detail pages (/training/[slug]) are deliberately NOT
 * part of this milestone. Programme dates, fees, durations, formats and
 * certificates are unconfirmed, so none are shown; visitors are directed to
 * enquire (WhatsApp / phone) and to the official KoboToolbox registration form.
 */
export default function TrainingPage() {
  const registrationLive = TRAINING_REGISTRATION.live;
  const contactLive = TRAINING_ENQUIRY.contact.live;

  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero
        title={TRAINING_HERO.title}
        description={TRAINING_HERO.description}
      >
        <LinkButton
          href={TRAINING_HERO.cta.href}
          variant="secondary"
          size="lg"
          rightIcon={<ChevronDown size={18} />}
        >
          {TRAINING_HERO.cta.label}
        </LinkButton>
      </PageHero>

      {/* 2. Training tracks — 13 approved track definitions (no detail links) */}
      <section
        id="programmes"
        aria-label={TRAINING_TRACKS_SECTION.heading}
        className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader
              title={TRAINING_TRACKS_SECTION.heading}
              description={TRAINING_TRACKS_SECTION.subheading}
            />
          </Reveal>

          <ul
            role="list"
            className="mt-12 flex flex-wrap justify-center gap-6 lg:gap-8"
          >
            {TRAINING_TRACKS.map((track, index) => {
              const Icon = TRACK_ICONS[track.id];
              const isOrange = index % 2 === 0;
              return (
                <Reveal
                  as="li"
                  key={track.id}
                  delay={(index % 3) * 80}
                  className="flex w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.34rem)]"
                >
                  <Card className="flex w-full flex-col p-6 lg:p-7">
                    <div
                      className={[
                        "mb-5 flex h-12 w-12 items-center justify-center rounded-xl",
                        isOrange
                          ? "bg-[#FFF7ED] text-[#F66207]"
                          : "bg-[#EEF2FF] text-[#0A117B]",
                      ].join(" ")}
                      aria-hidden="true"
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-[#0A117B]">
                      {track.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#475569]">
                      {track.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 3. Learning approach — existing approved homepage section, reused as-is */}
      <LearningApproachSection />

      {/* 4. Registration + enquiries */}
      <section
        aria-label="Registration and enquiries"
        className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <div
            className={[
              "mx-auto grid grid-cols-1 gap-6 lg:gap-8",
              registrationLive ? "md:grid-cols-2" : "max-w-2xl",
            ].join(" ")}
          >
            {registrationLive && (
              <Reveal className="flex">
                <Card accent="blue" className="flex w-full flex-col p-8 lg:p-10">
                  <h2 className="mb-4 text-2xl font-bold text-[#0A117B]">
                    {TRAINING_REGISTRATION.heading}
                  </h2>
                  <p className="mb-8 flex-1 text-lg leading-relaxed text-[#475569]">
                    {TRAINING_REGISTRATION.description}
                  </p>
                  <div>
                    <LinkButton
                      href={EXTERNAL_LINKS.TRAINING_REGISTRATION}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="lg"
                      aria-label={`${TRAINING_REGISTRATION.cta.label} (opens in a new tab)`}
                      rightIcon={<ExternalLink size={16} />}
                    >
                      {TRAINING_REGISTRATION.cta.label}
                    </LinkButton>
                  </div>
                </Card>
              </Reveal>
            )}

            <Reveal className="flex" delay={registrationLive ? 100 : 0}>
              <Card accent="orange" className="flex w-full flex-col p-8 lg:p-10">
                <h2 className="mb-4 text-2xl font-bold text-[#0A117B]">
                  {TRAINING_ENQUIRY.heading}
                </h2>
                <p className="mb-8 flex-1 text-lg leading-relaxed text-[#475569]">
                  {TRAINING_ENQUIRY.description}
                </p>
                <div className="flex flex-col items-start gap-4">
                  <LinkButton
                    href={EXTERNAL_LINKS.WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="lg"
                    aria-label={`${TRAINING_ENQUIRY.whatsappLabel} (opens in a new tab)`}
                    leftIcon={<MessageCircle size={18} />}
                  >
                    {TRAINING_ENQUIRY.whatsappLabel}
                  </LinkButton>
                  {contactLive && (
                    <LinkButton
                      href={TRAINING_ENQUIRY.contact.href}
                      variant="outline"
                      size="lg"
                    >
                      {TRAINING_ENQUIRY.contact.label}
                    </LinkButton>
                  )}
                  <a
                    href={`tel:${CONTACT.PHONE}`}
                    className="inline-flex items-center gap-2 text-base font-semibold text-[#0A117B] underline underline-offset-4 hover:text-[#060A4A]"
                  >
                    <Phone size={16} aria-hidden="true" />
                    <span>Call {CONTACT.PHONE_DISPLAY}</span>
                  </a>
                </div>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
