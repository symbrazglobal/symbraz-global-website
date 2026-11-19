/**
 * PartnershipsSpotlightSection — Homepage Section 8: Partnerships Spotlight
 * FRD §7 Section 8 | CONTENT_SPEC §1.7 — heading, description and one CTA only.
 * Mirrors the Corporate spotlight layout with an orange accent.
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Handshake, ArrowRight } from "lucide-react";
import { PARTNERSHIPS_SPOTLIGHT } from "@/data/home";

export function PartnershipsSpotlightSection() {
  return (
    <section
      aria-labelledby="partnerships-spotlight-heading"
      className="bg-white py-16 lg:py-20"
    >
      <Container size="lg">
        <Reveal className="flex flex-col gap-8 rounded-2xl border border-[#E2E8F0] border-l-4 border-l-[#F66207] bg-[#F8FAFC] p-8 sm:p-10 lg:flex-row lg:items-center lg:gap-12 lg:p-12">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#F66207]"
            aria-hidden="true"
          >
            <Handshake size={32} />
          </div>

          <div className="flex-1">
            <h2
              id="partnerships-spotlight-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A117B] mb-4"
            >
              {PARTNERSHIPS_SPOTLIGHT.heading}
            </h2>
            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#475569]">
              {PARTNERSHIPS_SPOTLIGHT.description}
            </p>
          </div>

          <div className="shrink-0">
            <LinkButton
              href={PARTNERSHIPS_SPOTLIGHT.cta.href}
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight size={18} />}
            >
              {PARTNERSHIPS_SPOTLIGHT.cta.label}
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
