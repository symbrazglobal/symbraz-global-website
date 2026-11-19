/**
 * LearningApproachSection — Homepage Section 6: Our Learning Approach
 * FRD §7 Section 6 | CONTENT_SPEC §1.6 — "Learn. Apply. Grow." 4-stage framework.
 *
 * Rendered as an ordered list (the stages are a sequence). A connector line
 * links the stages on large screens only.
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LEARNING_APPROACH } from "@/data/home";

export function LearningApproachSection() {
  return (
    <section
      aria-label={LEARNING_APPROACH.heading}
      className="bg-white py-16 lg:py-24"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeader
            title={LEARNING_APPROACH.heading}
            description={LEARNING_APPROACH.subheading}
          />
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
            {LEARNING_APPROACH.stages.map((stage, index) => (
              <Reveal
                as="li"
                key={stage.title}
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
                <h3 className="text-xl font-semibold text-[#0A117B] mb-2">
                  {stage.title}
                </h3>
                <p className="max-w-xs text-base leading-relaxed text-[#475569]">
                  {stage.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
