/**
 * FinalCtaSection — Homepage Section 9: Final Conversion Banner
 * FRD §7 Section 9 | CONTENT_SPEC §1.8 — dual CTAs (Explore Training / Contact Us).
 * Light brand-tint panel; no dark fill (supervisor preference).
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA } from "@/data/home";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#F8FAFC] py-16 lg:py-24 border-t border-[#E2E8F0]"
    >
      <Container size="lg">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-gradient-to-br from-[#EEF2FF] via-white to-[#FFF7ED] px-6 py-12 text-center shadow-sm sm:px-12 lg:py-16">
          <h2
            id="final-cta-heading"
            className="mx-auto max-w-3xl text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A117B] mb-5"
          >
            {FINAL_CTA.heading}
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569] mb-9">
            {FINAL_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LinkButton
              href={FINAL_CTA.primary.href}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              rightIcon={<ArrowRight size={18} />}
            >
              {FINAL_CTA.primary.label}
            </LinkButton>
            <LinkButton
              href={FINAL_CTA.secondary.href}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              {FINAL_CTA.secondary.label}
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
