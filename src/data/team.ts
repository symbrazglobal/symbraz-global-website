/**
 * Team data — single source for the homepage leadership preview and the /team page.
 *
 * Source: the company's "Company Profile Information Form" responses (17 people) and the
 * supplied portrait files. Names and job titles are shown exactly as provided, with two
 * confirmed name corrections: "Sani Abdullahi" and "Victor Nnaemeka Iberi" (their portrait
 * files were named differently). All 17 people have consented to publication of their
 * name, official job title and photograph on the public website.
 *
 * Order: the four selected leaders first (by `leadershipRank`), then everyone else in the
 * order of the source spreadsheet. Do NOT add roles, bios, links or contact details here
 * that were not supplied.
 *
 * Portraits live in public/images/team/ (optimised WebP, sRGB, max 800 x 1000 px) and are
 * displayed in a 4:5 frame anchored to the top so faces are never cropped.
 */

export interface TeamMember {
  id: string;
  /** Display name (confirmed spelling). */
  name: string;
  /** Official job title exactly as provided; null when none was supplied. */
  title: string | null;
  photo: { src: string; width: number; height: number };
  /** 1-4 for the homepage leadership selection; undefined for everyone else. */
  leadershipRank?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

/** All 19 team members — leaders first, then the rest in spreadsheet order. */
export const TEAM_MEMBERS: readonly TeamMember[] = [
  // {
  //   id: "muhammad-hassan",
  //   name: "Muhammad Hassan",
  //   title: "Director of Partnerships and Resource Mobilization",
  //   photo: { src: "/images/team/muhammad hassan.png", width: 571, height: 1000 },
  //   leadershipRank: 1,
  // },
  {
    id: "ibrahim-babatunde-ibrahim",
    name: "Ibrahim Babatunde Ibrahim",
    title: "Lead / Head of Operations",
    photo: {
      src: "/images/team/Ibrahim Babatunde Ibrahim.jpg",
      width: 800,
      height: 858,
    },
    leadershipRank: 1,
  },
  {
    id: "maryam-ibrahim-hamza",
    name: "Maryam Ibrahim Hamza",
    title: "Lead, Strategy, Technology and Partnerships",
    photo: {
      src: "/images/team/Maryam Ibrahim Hamza.jpeg",
      width: 750,
      height: 1000,
    },
    leadershipRank: 2,
  },

  // {
  //   id: "abdullahi-saudat-kamba",
  //   name: "Abdullahi Saudat Kamba",
  //   title: "Brand Consultant",
  //   photo: { src: "/images/team/Abdullahi Saudat Kamba.png", width: 726, height: 1000 },
  //   leadershipRank: 5,
  // },
  {
    id: "alliyu-ajagun",
    name: "Alliyu Ajagun",
    title: "Lead, Technology & Data Analytics",
    photo: { src: "/images/team/Alliyu Ajagun.jpeg", width: 707, height: 1000 },
    leadershipRank: 3,
  },
  {
    id: "alhassan-muhammed",
    name: "Alhassan Muhammed",
    title: "Lead, People & Administration",
    photo: {
      src: "/images/team/Alhassan Muhammed.jpeg",
      width: 800,
      height: 675,
    },
    leadershipRank: 4,
  },
  {
    id: "jimoh-saburi",
    name: "Jimoh Saburi",
    title: "Programme and Operation Lead",
    photo: { src: "/images/team/Jimoh Saburi.png", width: 750, height: 1000 },
    leadershipRank: 5,
  },
  {
    id: "victor-nnaemeka-iberi",
    name: "Victor Nnaemeka Iberi",
    title: "Software Developer",
    photo: {
      src: "/images/team/Victor N. Iberi.jpeg",
      width: 707,
      height: 1000,
    },
    leadershipRank: 6,
  },
  {
    id: "ordu-ebubendah",
    name: "Ordu Ebubendah",
    title: "Lead, Growth and Communications Department",
    photo: {
      src: "/images/team/Ordu Ebubendah-copy.jpeg",
      width: 772,
      height: 1000,
    },
    leadershipRank: 7,
  },
  {
    id: "sani-abdullahi",
    name: "Sani Abdullahi",
    title: "People & Administration Associate",
    photo: { src: "/images/team/Sanny Abdullahi.jpg", width: 600, height: 600 },
  },
  {
    id: "dorcas-abubakar-bishams",
    name: "Dorcas Abubakar Bishams",
    title: "Human Resource",
    photo: {
      src: "/images/team/Dorcas Bishams-2.jpeg",
      width: 654,
      height: 832,
    },
  },
  {
    id: "aliyu-garba-yusuf",
    name: "Aliyu Garba Yusuf",
    title: "Growth and Communication Strategist",
    photo: {
      src: "/images/team/Aliyu Garba Yusuf.jpg",
      width: 800,
      height: 675,
    },
  },
  {
    id: "john-kolawole-motito",
    name: "John Kolawole Motito",
    title: "Growth and Communication Associate",
    photo: {
      src: "/images/team/John Kolawole Motito.jpg",
      width: 668,
      height: 1000,
    },
  },
  {
    id: "oluwole-omotoso",
    name: "Oluwole Omotoso",
    // NOTE: the 'Role/Job Title' cell in the source spreadsheet repeats his name ("Oluwole OMOTOSO"),
    // not a job title. Left empty rather than inventing one — add the real title here when confirmed.
    title: null,
    photo: {
      src: "/images/team/Oluwole Omotoso.jpeg",
      width: 800,
      height: 837,
    },
  },
  {
    id: "dorcas-maunido-hunvio",
    name: "Dorcas Maunido Hunvio",
    title: "Data and Business Intelligence Analyst",
    photo: {
      src: "/images/team/Dorcas Maunido Hunvio.jpg",
      width: 800,
      height: 903,
    },
  },
  {
    id: "alli-gold-chukwugozirimu",
    name: "Alli Gold Chukwugozirimu",
    title: "People and Administration Department",
    photo: {
      src: "/images/team/Alli Gold Chukwugozirimu.png",
      width: 747,
      height: 1000,
    },
  },
  {
    id: "chidera-ekeigwe",
    name: "Chidera Ekeigwe",
    title: "People and Administration",
    photo: {
      src: "/images/team/Chidera Ekeigwe.jpeg",
      width: 750,
      height: 1000,
    },
  },
  {
    id: "victoria-onyemaechi",
    name: "Victoria Onyemaechi",
    title: "Data Analyst",
    photo: {
      src: "/images/team/Victoria Onyemaechi.jpg",
      width: 800,
      height: 928,
    },
  },
  {
    id: "godgift-orabelema-fiberesima",
    name: "Godgift Orabelema Fiberesima",
    title: "Data Analyst Associate",
    photo: {
      src: "/images/team/Godgift Orabelema Fiberesima.png",
      width: 750,
      height: 1000,
    },
  },
  {
    id: "olufunwa-itunu",
    name: "Olufunwa Itunu",
    title: "Growth and Communication Department",
    photo: { src: "/images/team/Olufunwa Itunu.png", width: 800, height: 800 },
  },
  {
    id: "faleke-taiwo-semilore",
    name: "Faleke Taiwo Semilore",
    title: "Growth and Communication Department",
    photo: {
      src: "/images/team/Faleke Taiwo Semilore.png",
      width: 800,
      height: 800,
    },
  },
];

/** The four leaders shown on the homepage and first on /team (ordered by rank). */
export const LEADERSHIP_TEAM: readonly TeamMember[] = TEAM_MEMBERS.filter(
  (member) => member.leadershipRank !== undefined,
);

/** Everyone not in the leadership selection, in spreadsheet order. */
export const OTHER_TEAM_MEMBERS: readonly TeamMember[] = TEAM_MEMBERS.filter(
  (member) => member.leadershipRank === undefined,
);

// ---------------------------------------------------------------------------
// Page copy (UI labels — not company claims)
// ---------------------------------------------------------------------------

export const TEAM_PAGE = {
  title: "Our Team",
  description: "Meet the people behind Symbraz Global.",
  leadershipHeading: "Leadership Team",
  membersHeading: "Team Members",
} as const;

export const TEAM_PREVIEW = {
  heading: "Our Leadership Team",
  cta: { label: "Meet the Team", href: "/team" },
} as const;
