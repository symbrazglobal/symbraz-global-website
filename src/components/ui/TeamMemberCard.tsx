/**
 * TeamMemberCard — UI Component
 *
 * One team member: portrait in a 4:5 frame (anchored to the top so faces are never
 * cropped), name and official job title. Used by the homepage leadership preview and
 * the /team page so both stay identical.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §3.3 (Card, optional 3px top accent line).
 * Contrast: name #0A117B and title #475569 on white are both well above 4.5:1.
 */

import Image from "next/image";
import { Card } from "./Card";
import type { TeamMember } from "@/data/team";

export interface TeamMemberCardProps {
  member: TeamMember;
  /** Top accent line colour (leaders use orange, others blue). */
  accent?: "orange" | "blue";
}

const SIZES =
  "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export function TeamMemberCard({ member, accent = "blue" }: TeamMemberCardProps) {
  return (
    <Card accent={accent} className="flex h-full w-full flex-col overflow-hidden">
      <div className="relative aspect-[4/5] w-full bg-[#EEF2FF]">
        <Image
          src={member.photo.src}
          alt={`Portrait of ${member.name}`}
          fill
          sizes={SIZES}
          className="object-cover object-top"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold leading-snug text-[#0A117B]">
          {member.name}
        </h3>
        {member.title && (
          <p className="mt-1 text-base leading-snug text-[#475569]">
            {member.title}
          </p>
        )}
      </div>
    </Card>
  );
}
