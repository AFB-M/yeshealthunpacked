import { Network, Users, Handshake, GraduationCap, Sprout } from "lucide-react";
export const strategyUrl = "https://youth.africacdc.org/yeshealth-strategy/";
export const strategyPdf =
  "https://youth.africacdc.org/wp-content/uploads/2025/10/EN_YES-Health.pdf";
export const objectives = [
  {
    id: 1,
    title: "Architectures for Youth Engagement",
    short: "A seat at the table",
    description: "Building structures that make youth participation meaningful and sustainable.",
    icon: Network,
    theme: "sage",
    keywords: [
      "Leadership",
      "Health policy",
      "Youth organisation leader",
      "Youth advocate",
      "Advocacy",
    ],
    activities: [
      "Explore how youth voices can inform health decisions.",
      "Learn about meaningful representation and participation.",
      "Connect with youth-led organisations in your community.",
    ],
    pathways: [
      "Contribute your perspective to a youth health dialogue.",
      "Develop advocacy and facilitation skills.",
    ],
    stakeholders: ["Youth organisations", "Public health institutions", "Policy makers"],
  },
  {
    id: 2,
    title: "Accessible and Inclusive Spaces",
    short: "Space for every voice",
    description:
      "Creating physical and digital spaces where young people can engage, collaborate and contribute.",
    icon: Users,
    theme: "mint",
    keywords: [
      "Digital health and technology",
      "Technology professional",
      "Programming",
      "Design",
      "Communication",
      "Community volunteer",
      "Community health",
    ],
    activities: [
      "Consider barriers to participation, including access and disability.",
      "Explore inclusive digital and community spaces.",
      "Share accessible health information.",
    ],
    pathways: [
      "Design accessible tools for health information.",
      "Facilitate a local community discussion.",
    ],
    stakeholders: ["Community groups", "Digital innovators", "Youth networks"],
  },
  {
    id: 3,
    title: "Youth-led and Youth-oriented Partnerships",
    short: "Stronger, together",
    description: "Strengthening partnerships that support young people's ideas and initiatives.",
    icon: Handshake,
    theme: "ivory",
    keywords: [
      "Collaborate",
      "Entrepreneur",
      "Community mobilisation",
      "Project management",
      "Communication",
      "Youth organisation leader",
    ],
    activities: [
      "Identify collaborators with complementary skills.",
      "Explore partnerships across health, education and technology.",
      "Learn how to build equitable collaboration.",
    ],
    pathways: ["Join a cross-disciplinary youth network.", "Co-design a community health project."],
    stakeholders: ["Youth-led organisations", "Civil society", "Education partners"],
  },
  {
    id: 4,
    title: "Talent and Workforce Development",
    short: "Grow into your potential",
    description:
      "Developing the skills, experience and capacity of the next generation of public health professionals.",
    icon: GraduationCap,
    theme: "sage",
    keywords: [
      "Student",
      "Health professional",
      "Researcher",
      "Research",
      "Data analysis",
      "Workforce development",
      "Learn new skills",
      "Clinical skills",
      "Research and evidence",
    ],
    activities: [
      "Identify skills relevant to public health.",
      "Explore learning and mentorship resources.",
      "Build practical experience through a personal project.",
    ],
    pathways: [
      "Develop research and data literacy.",
      "Explore mentorship and public health learning.",
    ],
    stakeholders: ["Universities", "Training institutions", "Public health professionals"],
  },
  {
    id: 5,
    title: "Financing Youth-led Initiatives",
    short: "Ideas deserve a chance",
    description: "Supporting youth-led ideas and initiatives through sustainable financing.",
    icon: Sprout,
    theme: "gold",
    keywords: [
      "Entrepreneur",
      "Entrepreneurship and innovation",
      "Build something",
      "Lead a project",
      "Project management",
    ],
    activities: [
      "Learn the essentials of project budgeting.",
      "Explore what makes an initiative sustainable.",
      "Develop a clear problem statement and project proposal.",
    ],
    pathways: [
      "Draft a proposal for a youth-led health initiative.",
      "Build budgeting and funding-readiness skills.",
    ],
    stakeholders: ["Youth entrepreneurs", "Funding partners", "Innovation communities"],
  },
];
export const backgroundOptions = [
  "Student",
  "Health professional",
  "Researcher",
  "Technology professional",
  "Entrepreneur",
  "Youth advocate",
  "Community volunteer",
  "Youth organisation leader",
  "Other",
];
export const interestOptions = [
  "Public health",
  "Digital health and technology",
  "Research and evidence",
  "Health policy",
  "Advocacy",
  "Community health",
  "Leadership",
  "Entrepreneurship and innovation",
  "Health communication",
  "Workforce development",
];
export const skillOptions = [
  "Research",
  "Data analysis",
  "Programming",
  "Design",
  "Communication",
  "Leadership",
  "Project management",
  "Community mobilisation",
  "Advocacy",
  "Clinical skills",
  "Writing",
  "Other",
];
export const contributionOptions = [
  "Join an initiative",
  "Volunteer",
  "Conduct research",
  "Build something",
  "Advocate",
  "Learn new skills",
  "Collaborate",
  "Lead a project",
];
export const countries = [
  "Algeria",
  "Angola",
  "Benin",
  "Botswana",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cameroon",
  "Central African Republic",
  "Chad",
  "Comoros",
  "Democratic Republic of the Congo",
  "Republic of the Congo",
  "Côte d’Ivoire",
  "Djibouti",
  "Egypt",
  "Equatorial Guinea",
  "Eritrea",
  "Eswatini",
  "Ethiopia",
  "Gabon",
  "Gambia",
  "Ghana",
  "Guinea",
  "Guinea-Bissau",
  "Kenya",
  "Lesotho",
  "Liberia",
  "Libya",
  "Madagascar",
  "Malawi",
  "Mali",
  "Mauritania",
  "Mauritius",
  "Morocco",
  "Mozambique",
  "Namibia",
  "Niger",
  "Nigeria",
  "Rwanda",
  "São Tomé and Príncipe",
  "Senegal",
  "Seychelles",
  "Sierra Leone",
  "Somalia",
  "South Africa",
  "South Sudan",
  "Sudan",
  "Tanzania",
  "Togo",
  "Tunisia",
  "Uganda",
  "Zambia",
  "Zimbabwe",
  "Sahrawi Arab Democratic Republic",
];
export type Profile = {
  country: string;
  background: string[];
  interests: string[];
  skills: string[];
  contributions: string[];
  other: string;
};
export const emptyProfile: Profile = {
  country: "",
  background: [],
  interests: [],
  skills: [],
  contributions: [],
  other: "",
};
export function matchObjectives(profile: Profile) {
  const values = [
    ...profile.background,
    ...profile.interests,
    ...profile.skills,
    ...profile.contributions,
  ];
  return objectives
    .map((objective) => ({
      ...objective,
      matches: objective.keywords.filter((k) => values.includes(k)),
    }))
    .sort((a, b) => b.matches.length - a.matches.length || a.id - b.id)
    .slice(0, 3);
}
export function parseProfile(raw: string): Profile | null {
  try {
    const p: unknown = JSON.parse(raw);
    if (!p || typeof p !== "object") return null;
    const v = p as Record<string, unknown>;
    if (typeof v["country"] !== "string" || typeof v["other"] !== "string") return null;
    for (const key of ["background", "interests", "skills", "contributions"]) {
      if (!Array.isArray(v[key]) || !(v[key] as unknown[]).every((x) => typeof x === "string"))
        return null;
    }
    return p as Profile;
  } catch {
    return null;
  }
}
export const categories = [
  "All",
  "Programmes",
  "Training",
  "Fellowships",
  "Mentorship",
  "Research",
  "Networks",
  "Funding",
  "Youth participation",
];
export const opportunities = [
  {
    id: 1,
    title: "Public health learning pathway",
    category: "Training",
    coverage: "Africa-wide · Online",
    eligibility: "Open learning",
    description:
      "An illustrative starting point for building public health knowledge, research literacy and community engagement skills.",
    url: "https://www.who.int/health-topics",
    linkLabel: "Explore WHO health topics",
  },
  {
    id: 2,
    title: "Youth engagement network",
    category: "Networks",
    coverage: "Africa-wide",
    eligibility: "Youth advocates",
    description:
      "An example of how a youth network resource could appear here. Explore the official Africa CDC Youth Program for published information.",
    url: "https://youth.africacdc.org/",
    linkLabel: "Visit the official Youth Program",
  },
  {
    id: 3,
    title: "Community research collaboration",
    category: "Research",
    coverage: "Local communities · Africa",
    eligibility: "Students & researchers",
    description:
      "A sample participation pathway for people interested in evidence, community perspectives and collaborative research.",
    url: null,
    linkLabel: null,
  },
  {
    id: 4,
    title: "Youth-led innovation funding readiness",
    category: "Funding",
    coverage: "Africa-wide",
    eligibility: "Youth-led teams",
    description:
      "An illustrative resource category for proposal development and budgeting. No funding call or application is available.",
    url: null,
    linkLabel: null,
  },
  {
    id: 5,
    title: "Public health mentorship",
    category: "Mentorship",
    coverage: "Africa-wide · Online",
    eligibility: "Emerging professionals",
    description:
      "A sample mentorship listing to demonstrate how future verified resources may be presented.",
    url: null,
    linkLabel: null,
  },
  {
    id: 6,
    title: "Youth participation dialogue",
    category: "Youth participation",
    coverage: "Africa-wide",
    eligibility: "Young people",
    description:
      "An illustrative community dialogue pathway. This is not a scheduled event or an invitation from Africa CDC.",
    url: null,
    linkLabel: null,
  },
];
export function filterOpportunities(search: string, category: string) {
  return opportunities.filter(
    (o) =>
      (category === "All" || o.category === category) &&
      `${o.title} ${o.description} ${o.coverage} ${o.eligibility}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | YES!Health Unpacked` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | YES!Health Unpacked` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
