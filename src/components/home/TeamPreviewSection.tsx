/**
 * TeamPreviewSection — Homepage: Leadership Team preview
 *
 * The four selected leaders (from the shared src/data/team.ts) plus a "Meet the Team"
 * button linking to the full /team page. White band with a top divider so it separates
 * cleanly from the Learning Approach section above and the Corporate spotlight below.
 */

import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TeamMemberCard } from "@/components/ui/TeamMemberCard";
import { LEADERSHIP_TEAM, TEAM_PREVIEW } from "@/data/team";

export function TeamPreviewSection() {
  return (
    <section
      aria-label={TEAM_PREVIEW.heading}
      className="border-t border-[#E2E8F0] bg-white py-16 lg:py-24"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeader title={TEAM_PREVIEW.heading} />
        </Reveal>

        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {LEADERSHIP_TEAM.slice(0, 4).map((member, index) => (
            <Reveal
              as="li"
              key={member.id}
              delay={index * 80}
              className="mx-auto flex w-full max-w-sm sm:max-w-none"
            >
              <TeamMemberCard member={member} accent="orange" />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 text-center" delay={80}>
          <LinkButton
            href={TEAM_PREVIEW.cta.href}
            variant="secondary"
            size="md"
            rightIcon={<ArrowRight size={18} />}
          >
            {TEAM_PREVIEW.cta.label}
          </LinkButton>
        </Reveal>
      </Container>
    </section>
  );
}
