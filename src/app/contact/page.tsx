import { createPageMetadata } from "@/lib/metadata";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT, EXTERNAL_LINKS } from "@/lib/constants";

/**
 * Contact Us — /contact
 * FRD §15.1 | CONTENT_SPEC §11 — STATIC page: approved hero and official
 * contact details only.
 *
 * Deliberately NOT included (pending infrastructure decisions and approval):
 * the enquiry form, validation, spam protection, API routes/server actions,
 * email sending, and any claim about response times or that email enquiries
 * are being received. The email mailbox is still pending operational
 * confirmation — the address is shown as approved, nothing more is promised.
 * Existing gated "Contact" CTAs (their `live` flags) stay off until the form
 * is operational and the Privacy Policy is published.
 */

const HERO = {
  title: "Let's Start a Conversation.",
  description:
    "Whether you are interested in our training programmes, corporate services, mentorship network or partnership opportunities, we would like to hear from you. Contact our team and let us know how we can work together.",
} as const;

/** Meta description: first sentence of the approved hero description, verbatim. */
const META_DESCRIPTION =
  "Whether you are interested in our training programmes, corporate services, mentorship network or partnership opportunities, we would like to hear from you.";

const CONTACT_DETAILS_HEADING = "Official Contact Details";
const SOCIAL_HEADING = "Official Social Channels";

/** Official social profiles (URLs come from the central constants). */
const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: EXTERNAL_LINKS.LINKEDIN,
    ariaLabel: "Follow Symbraz Global on LinkedIn (opens in a new tab)",
  },
  {
    label: "Instagram",
    href: EXTERNAL_LINKS.INSTAGRAM,
    ariaLabel: "Follow Symbraz Global on Instagram (opens in a new tab)",
  },
  {
    label: "X",
    href: EXTERNAL_LINKS.TWITTER_X,
    ariaLabel:
      "Follow Symbraz Global on X, formerly Twitter (opens in a new tab)",
  },
  {
    label: "Facebook",
    href: EXTERNAL_LINKS.FACEBOOK,
    ariaLabel: "Follow Symbraz Global on Facebook (opens in a new tab)",
  },
] as const;

export const metadata = createPageMetadata({
  title: "Contact Us",
  description: META_DESCRIPTION,
  path: "/contact",
});

const linkClass =
  "font-semibold text-[#0A117B] underline underline-offset-4 hover:text-[#060A4A]";

export default function ContactPage() {
  return (
    <main id="main-content">
      {/* 1. Hero */}
      <PageHero title={HERO.title} description={HERO.description} />

      {/* 2. Official contact details */}
      <section
        aria-label={CONTACT_DETAILS_HEADING}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={CONTACT_DETAILS_HEADING} />
          </Reveal>

          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {/* Address */}
            <Reveal as="li" className="flex">
              <Card className="flex w-full flex-col p-6">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F66207]"
                  aria-hidden="true"
                >
                  <MapPin size={24} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#0A117B]">
                  Address
                </h3>
                <address className="text-base not-italic leading-relaxed text-[#475569]">
                  {CONTACT.ADDRESS}
                </address>
              </Card>
            </Reveal>

            {/* Phone */}
            <Reveal as="li" className="flex" delay={80}>
              <Card className="flex w-full flex-col p-6">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#0A117B]"
                  aria-hidden="true"
                >
                  <Phone size={24} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#0A117B]">
                  Phone
                </h3>
                <p className="text-base leading-relaxed">
                  <a href={`tel:${CONTACT.PHONE}`} className={linkClass}>
                    {CONTACT.PHONE_DISPLAY}
                  </a>
                </p>
              </Card>
            </Reveal>

            {/* WhatsApp */}
            <Reveal as="li" className="flex" delay={160}>
              <Card className="flex w-full flex-col p-6">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F66207]"
                  aria-hidden="true"
                >
                  <MessageCircle size={24} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#0A117B]">
                  WhatsApp
                </h3>
                <p className="text-base leading-relaxed">
                  <a
                    href={EXTERNAL_LINKS.WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat on WhatsApp at ${CONTACT.PHONE_DISPLAY} (opens in a new tab)`}
                    className={linkClass}
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </Card>
            </Reveal>

            {/* Email — address shown as approved; no promise about receipt or response */}
            <Reveal as="li" className="flex" delay={240}>
              <Card className="flex w-full flex-col p-6">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#0A117B]"
                  aria-hidden="true"
                >
                  <Mail size={24} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#0A117B]">
                  Email
                </h3>
                <p className="break-words text-base leading-relaxed">
                  <a
                    href={CONTACT.EMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Email ${CONTACT.EMAIL} (opens in a new tab)`}
                    className={linkClass}
                  >
                    {CONTACT.EMAIL}
                  </a>
                </p>
              </Card>
            </Reveal>
          </ul>
        </Container>
      </section>

      {/* 3. Official social channels */}
      <section aria-label={SOCIAL_HEADING} className="bg-white py-16 lg:py-24">
        <Container size="lg">
          <Reveal>
            <SectionHeader title={SOCIAL_HEADING} />
          </Reveal>

          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {SOCIAL_LINKS.map((social, index) => (
              <Reveal
                as="li"
                key={social.label}
                delay={index * 80}
                className="flex"
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-lg font-semibold text-[#0A117B] transition-colors duration-200 hover:border-[#0A117B]/40 hover:bg-white"
                >
                  <span>{social.label}</span>
                  <ExternalLink
                    size={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
