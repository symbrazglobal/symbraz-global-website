/**
 * CorporateSpotlightSection — Homepage Section 7: Corporate Training Spotlight
 * FRD §7 Section 7 | CONTENT_SPEC §1.7 — heading, description and one CTA only.
 * Light panel with a brand-blue accent (supervisor preference: light backgrounds).
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Building2, ArrowRight } from "lucide-react";
import { CORPORATE_SPOTLIGHT } from "@/data/home";

export function CorporateSpotlightSection() {
  return (
    <section
      aria-labelledby="corporate-spotlight-heading"
      className="bg-[#F8FAFC] py-16 lg:py-20 border-y border-[#E2E8F0]"
    >
      <Container size="lg">
        <Reveal className="flex flex-col gap-8 rounded-2xl border border-[#E2E8F0] border-l-4 border-l-[#0A117B] bg-white p-8 shadow-sm sm:p-10 lg:flex-row lg:items-center lg:gap-12 lg:p-12">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#0A117B]"
            aria-hidden="true"
          >
            <Building2 size={32} />
          </div>

          <div className="flex-1">
            <h2
              id="corporate-spotlight-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A117B] mb-4"
            >
              {CORPORATE_SPOTLIGHT.heading}
            </h2>
            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#475569]">
              {CORPORATE_SPOTLIGHT.description}
            </p>
          </div>

          <div className="shrink-0">
            <LinkButton
              href={CORPORATE_SPOTLIGHT.cta.href}
              variant="primary"
              size="md"
              rightIcon={<ArrowRight size={18} />}
            >
              {CORPORATE_SPOTLIGHT.cta.label}
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
