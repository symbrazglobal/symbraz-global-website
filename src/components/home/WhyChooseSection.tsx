/**
 * WhyChooseSection — Homepage Section 5: Why Choose Symbraz Global?
 * FRD §7 Section 5 | CONTENT_SPEC §1.5 — 6 value pillars, approved copy only.
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WHY_CHOOSE, WHY_CHOOSE_ICONS } from "@/data/home";

export function WhyChooseSection() {
  return (
    <section
      aria-label={WHY_CHOOSE.heading}
      className="bg-[#F8FAFC] py-16 lg:py-24 border-y border-[#E2E8F0]"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeader title={WHY_CHOOSE.heading} />
        </Reveal>

        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {WHY_CHOOSE.items.map((item, index) => {
            const Icon = WHY_CHOOSE_ICONS[index];
            return (
              <Reveal as="li" key={item.title} delay={(index % 3) * 80} className="flex">
                <Card className="flex w-full gap-4 p-6">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#F66207]"
                    aria-hidden="true"
                  >
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0A117B] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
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
