import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TeamMemberCard } from "@/components/ui/TeamMemberCard";
import {
  TEAM_PAGE,
  LEADERSHIP_TEAM,
  OTHER_TEAM_MEMBERS,
} from "@/data/team";

export const metadata = createPageMetadata({
  title: TEAM_PAGE.title,
  description: TEAM_PAGE.description,
  path: "/team",
});

/**
 * Our Team — /team
 * All 17 team members from src/data/team.ts: the four selected leaders first, then
 * everyone else in spreadsheet order. Names and job titles are shown exactly as supplied.
 */
export default function TeamPage() {
  return (
    <main id="main-content">
      <PageHero title={TEAM_PAGE.title} description={TEAM_PAGE.description} />

      {/* Leadership Team — the four leaders (same selection as the homepage) */}
      <section
        aria-label={TEAM_PAGE.leadershipHeading}
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={TEAM_PAGE.leadershipHeading} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {LEADERSHIP_TEAM.map((member, index) => (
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
        </Container>
      </section>

      {/* Team Members — everyone else; wrapping flex keeps the last row centred */}
      <section
        aria-label={TEAM_PAGE.membersHeading}
        className="bg-white py-16 lg:py-24"
      >
        <Container size="lg">
          <Reveal>
            <SectionHeader title={TEAM_PAGE.membersHeading} />
          </Reveal>
          <ul
            role="list"
            className="mt-12 flex flex-wrap justify-center gap-6"
          >
            {OTHER_TEAM_MEMBERS.map((member, index) => (
              <Reveal
                as="li"
                key={member.id}
                delay={(index % 4) * 80}
                className="flex w-full max-w-sm sm:max-w-none sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]"
              >
                <TeamMemberCard member={member} accent="blue" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
