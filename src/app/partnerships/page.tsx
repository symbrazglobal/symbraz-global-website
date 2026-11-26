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
  PARTNERSHIPS_HERO,
  PARTNERSHIPS_META_DESCRIPTION,
  PARTNERSHIP_MODELS_HEADING,
  PARTNERSHIP_MODELS,
  WHY_PARTNER_HEADING,
  WHY_PARTNER_BENEFITS,
  PARTNERSHIP_CTA,
} from "@/data/partnerships";

export const metadata = createPageMetadata({
  title: "Strategic Partnerships",
  description: PARTNERSHIPS_META_DESCRIPTION,
  path: "/partnerships",
});

/**
 * Strategic Partnerships — /partnerships
 * FRD §11 | CONTENT_SPEC §7 — static page, approved copy only.
 *
 * Enquiries: WhatsApp and phone are the live interim channels (Training and
 * Corporate page pattern). The approved Contact button
 * (`Discuss a Partnership` -> /contact?type=Partnership) is gated by
 * `PARTNERSHIP_CTA.contact.live` until the Contact page exists (Phase 5).
 * No form, backend, partner logos or statistics.
 */
export default function PartnershipsPage() {
  const contactLive = PARTNERSHIP_CTA.contact.live;

  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero
        title={PARTNERSHIPS_HERO.title}
        description={PARTNERSHIPS_HERO.description}
      />

      {/* 2. Partnership Models — 6 approved models */}
      <section
        aria-label={PARTNERSHIP_MODELS_HEADING}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={PARTNERSHIP_MODELS_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {PARTNERSHIP_MODELS.map((model, index) => {
              const Icon = model.icon;
              return (
                <Reveal
                  as="li"
                  key={model.title}
                  delay={(index % 3) * 80}
                  className="flex"
                >
                  <Card className="flex w-full flex-col p-6 lg:p-7">
                    <div
                      className={[
                        "mb-5 flex h-12 w-12 items-center justify-center rounded-xl",
                        index % 2 === 0
                          ? "bg-[#FFF7ED] text-[#F66207]"
                          : "bg-[#EEF2FF] text-[#0A117B]",
                      ].join(" ")}
                      aria-hidden="true"
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-[#0A117B]">
                      {model.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#475569]">
                      {model.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 3. Why Partner With Symbraz Global? — 6 approved benefits */}
      <section
        aria-label={WHY_PARTNER_HEADING}
        className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={WHY_PARTNER_HEADING} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {WHY_PARTNER_BENEFITS.map((benefit, index) => (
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

      {/* 4. Partnership enquiry — WhatsApp + phone live; Contact button gated */}
      <section
        aria-label="Partnership enquiries"
        className="bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="md">
          <Reveal>
            <Card accent="orange" className="p-8 text-center sm:p-10 lg:p-12">
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#0A117B] sm:text-3xl">
                {PARTNERSHIP_CTA.heading}
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#475569]">
                {PARTNERSHIP_CTA.description}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <LinkButton
                  href={EXTERNAL_LINKS.WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  aria-label={`${PARTNERSHIP_CTA.whatsappLabel} (opens in a new tab)`}
                  leftIcon={<MessageCircle size={18} />}
                >
                  {PARTNERSHIP_CTA.whatsappLabel}
                </LinkButton>
                {contactLive && (
                  <LinkButton
                    href={PARTNERSHIP_CTA.contact.href}
                    variant="secondary"
                    size="lg"
                  >
                    {PARTNERSHIP_CTA.contact.label}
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
