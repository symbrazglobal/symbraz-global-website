/**
 * WhatWeDoSection — Homepage Section 3: What We Do (5 core capability pillars)
 * FRD §7 Section 3 | CONTENT_SPEC §1.3
 *
 * Five cards in a centred, wrapping layout (3 + 2 on desktop) so the last
 * row stays balanced.
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WHAT_WE_DO } from "@/data/home";

export function WhatWeDoSection() {
  return (
    <section
      aria-label="What We Do"
      className="bg-[#F8FAFC] py-16 lg:py-24 border-y border-[#E2E8F0]"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeader title="What We Do" />
        </Reveal>

        <ul
          role="list"
          className="mt-12 flex flex-wrap justify-center gap-6 lg:gap-8"
        >
          {WHAT_WE_DO.map((pillar, index) => {
            const Icon = pillar.icon;
            const isOrange = index % 2 === 0;
            return (
              <Reveal
                as="li"
                key={pillar.title}
                delay={index * 80}
                className="flex w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.34rem)]"
              >
                <Card hoverable className="flex w-full flex-col p-6 lg:p-7">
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
                  <h3 className="text-xl font-semibold text-[#0A117B] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="flex-1 text-base leading-relaxed text-[#475569] mb-6">
                    {pillar.description}
                  </p>
                  <div>
                    <LinkButton
                      href={pillar.cta.href}
                      variant="outline"
                      size="sm"
                    >
                      {pillar.cta.label}
                    </LinkButton>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
