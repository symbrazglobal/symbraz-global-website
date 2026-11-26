import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import {
  ABOUT_HERO,
  ABOUT_NARRATIVE,
  MISSION,
  VISION,
  CORE_VALUES,
  OPERATING_PHILOSOPHY,
} from "@/data/about";

export const metadata = createPageMetadata({
  title: "About Us",
  description: ABOUT_NARRATIVE[0],
  path: "/about",
});

/**
 * About Us — /about
 * FRD §5 (page 2) | CONTENT_SPEC §2 — approved copy only, no CTAs,
 * no team/leadership section, no statistics.
 */
export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero title={ABOUT_HERO.title} tagline={ABOUT_HERO.tagline} />

      {/* Company narrative */}
      <section
        aria-label="Company overview"
        className="bg-white py-16 lg:py-24"
      >
        <Container size="md">
          <Reveal className="space-y-6">
            {ABOUT_NARRATIVE.map((text, index) => (
              <p
                key={text}
                className={
                  index === 0
                    ? "text-xl font-medium leading-relaxed text-[#0F172A]"
                    : "text-lg leading-relaxed text-[#475569]"
                }
              >
                {text}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section
        aria-label="Mission and Vision"
        className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <Reveal className="flex">
              <Card accent="orange" className="w-full p-8 lg:p-10">
                <h2 className="mb-4 text-2xl font-bold text-[#0A117B]">
                  Mission
                </h2>
                <p className="text-lg leading-relaxed text-[#475569]">
                  {MISSION}
                </p>
              </Card>
            </Reveal>
            <Reveal className="flex" delay={100}>
              <Card accent="blue" className="w-full p-8 lg:p-10">
                <h2 className="mb-4 text-2xl font-bold text-[#0A117B]">
                  Vision
                </h2>
                <p className="text-lg leading-relaxed text-[#475569]">
                  {VISION}
                </p>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section aria-label="Core Values" className="bg-white py-16 lg:py-24">
        <Container size="lg">
          <Reveal>
            <SectionHeader title="Core Values" />
          </Reveal>

          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {CORE_VALUES.map((value, index) => {
              const Icon = value.icon;
              const isOrange = index % 2 === 0;
              return (
                <Reveal
                  as="li"
                  key={value.title}
                  delay={(index % 3) * 80}
                  className="flex"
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
                      {value.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#475569]">
                      {value.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Operating Philosophy */}
      <section
        aria-labelledby="operating-philosophy-heading"
        className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="md">
          <Reveal className="border-l-4 border-l-[#0A117B] pl-6 sm:pl-8">
            <h2
              id="operating-philosophy-heading"
              className="mb-6 text-2xl font-bold tracking-tight text-[#0A117B] sm:text-3xl"
            >
              Our Operating Philosophy
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-[#475569]">
              {OPERATING_PHILOSOPHY.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
