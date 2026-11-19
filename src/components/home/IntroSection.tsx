/**
 * IntroSection — Homepage Section 2: Company Introduction / Narrative
 * FRD §7 Section 2 | CONTENT_SPEC §1.2
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { INTRO } from "@/data/home";

export function IntroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-white py-16 lg:py-24"
    >
      <Container size="lg">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Heading column */}
          <Reveal className="lg:col-span-5">
            <div
              className="mb-5 h-1 w-14 rounded-full bg-[#F66207]"
              aria-hidden="true"
            />
            <h2
              id="intro-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A117B]"
            >
              {INTRO.heading}
            </h2>
          </Reveal>

          {/* Narrative column */}
          <Reveal className="lg:col-span-7" delay={100}>
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              {INTRO.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-8">
              <LinkButton
                href={INTRO.cta.href}
                variant="secondary"
                size="md"
                rightIcon={<ArrowRight size={18} />}
              >
                {INTRO.cta.label}
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
