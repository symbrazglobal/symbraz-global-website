/**
 * TechnologyAreasSection — Homepage Section 4: Technology Areas We Focus On
 * FRD §7 Section 4 | CONTENT_SPEC §1.4
 *
 * 13 focus tiles generated from TRAINING_TRACKS (single source of truth for the
 * track names — shared with the future /training page). Tiles show the track
 * name only; the approved descriptions live on /training.
 */

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";
import { TRAINING_TRACKS } from "@/lib/constants";
import { TECH_AREAS_SECTION, TRACK_ICONS } from "@/data/home";

export function TechnologyAreasSection() {
  return (
    <section
      aria-label={TECH_AREAS_SECTION.heading}
      className="bg-white py-16 lg:py-24"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeader
            title={TECH_AREAS_SECTION.heading}
            description={TECH_AREAS_SECTION.subheading}
          />
        </Reveal>

        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {TRAINING_TRACKS.map((track, index) => {
            const Icon = TRACK_ICONS[track.id];
            return (
              <Reveal
                as="li"
                key={track.id}
                delay={(index % 4) * 60}
                className="group flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F66207]/40 hover:bg-white hover:shadow-[0_10px_25px_-5px_rgba(10,17,123,0.08)]"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#0A117B] transition-colors duration-200 group-hover:bg-[#FFF7ED] group-hover:text-[#F66207]"
                  aria-hidden="true"
                >
                  <Icon size={22} />
                </span>
                <span className="text-base font-semibold text-[#0F172A] leading-snug">
                  {track.title}
                </span>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-10 text-center" delay={80}>
          <LinkButton
            href={TECH_AREAS_SECTION.cta.href}
            variant="primary"
            size="md"
            rightIcon={<ArrowRight size={18} />}
          >
            {TECH_AREAS_SECTION.cta.label}
          </LinkButton>
        </Reveal>
      </Container>
    </section>
  );
}
