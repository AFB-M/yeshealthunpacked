import { strategyPdf } from "@/data/strategy";

type OfficialSection =
  | { status: "unverified"; placeholder: string }
  | { status: "verified"; statements: string[]; sourceUrl: string; pages: number[] };

type Interpretation = { kind: "interpretation"; text: string };
type Participation = { kind: "illustrative"; suggestions: string[] };

export type ObjectiveContent = {
  id: number;
  overview: Interpretation;
  plainLanguage: Interpretation;
  activitiesAndCommitments: OfficialSection;
  whyItMatters: Interpretation;
  participation: Participation;
  stakeholderRoles: OfficialSection;
  reference: {
    url: string;
    section: string;
    verification: "unverified";
    pages: null;
    note: string;
  };
};

// These entries are editorial interpretations, not source-verified extracts.
// Verified official sections must supply statements and their source references.
// Keep source locations unset until checked against the original document.
export const objectiveContent: ObjectiveContent[] = [
  {
    id: 1,
    overview: {
      kind: "interpretation",
      text: "This objective can be understood as a focus on the structures behind youth participation: how young people gain a voice, how that voice reaches decision-makers and how participation can continue beyond a single event.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "A seat at the table is only useful if there is a meaningful way to contribute. Think about who gets invited into health discussions, how their input is considered and whether they hear what happened next. The question here is how participation becomes part of the way institutions work, rather than a one-off invitation.",
    },
    activitiesAndCommitments: {
      status: "unverified",
      placeholder:
        "Verification pending: the official activities and commitments concerning youth engagement structures have not yet been checked against Objective 1. No specific bodies, representation arrangements or institutional commitments are asserted here.",
    },
    whyItMatters: {
      kind: "interpretation",
      text: "Without a clear route into decisions, young people can be visible in a discussion but have little influence over its outcome. Participation structures matter because they can create continuity, clarify how input is heard and make it easier to ask for feedback. This objective is about the conditions for a meaningful voice—not simply the number of young people in a room.",
    },
    participation: {
      kind: "illustrative",
      suggestions: [
        "Map how young people currently contribute to health decisions in your community, and note where their voices are missing.",
        "Work with peers to prepare a short, evidence-informed statement on a health issue you care about.",
        "Practise facilitation and listening so that a youth discussion reflects different perspectives, not just the most confident voices.",
      ],
    },
    stakeholderRoles: {
      status: "unverified",
      placeholder:
        "Verification pending: any stakeholder responsibilities for establishing, sustaining or responding to youth engagement structures must be confirmed from the official strategy. No responsibility is assigned to a specific institution here.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 1: Architectures for Youth Engagement",
      verification: "unverified",
      pages: null,
      note: "The objective-specific activities, roles and source page locations have not yet been verified against the original strategy.",
    },
  },
  {
    id: 2,
    overview: {
      kind: "interpretation",
      text: "This objective can be understood as a focus on access to participation: the physical and digital settings where young people can meet, share ideas and work together, and the barriers that may keep some people out.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "An open invitation does not make a space accessible to everyone. Travel costs, connectivity, language, disability access and the way a discussion is organised can affect who takes part. The question here is whether young people with different circumstances can actually enter, feel welcome and contribute.",
    },
    activitiesAndCommitments: {
      status: "unverified",
      placeholder:
        "Verification pending: the official activities and commitments relating to physical and digital participation spaces have not yet been checked against Objective 2. No platforms, facilities or accessibility requirements are presented as official commitments.",
    },
    whyItMatters: {
      kind: "interpretation",
      text: "When participation depends on reliable internet, money to travel or confidence in a particular language, the same groups can repeatedly be left out. More accessible spaces can bring in experiences that would otherwise be missing. This objective draws attention to who is able to participate, not just whether a space exists.",
    },
    participation: {
      kind: "illustrative",
      suggestions: [
        "Ask peers what makes a local meeting or online discussion difficult to access, and document their suggestions.",
        "Adapt a piece of health information into a low-bandwidth, easy-to-read or locally relevant format.",
        "Explore accessible design with people who have different access needs before building a participation tool.",
      ],
    },
    stakeholderRoles: {
      status: "unverified",
      placeholder:
        "Verification pending: the official roles of stakeholders in creating or maintaining accessible participation spaces must be checked against the strategy. The participation ideas above do not establish duties for technology providers, communities or institutions.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 2: Accessible and Inclusive Spaces",
      verification: "unverified",
      pages: null,
      note: "The objective-specific activities, roles and source page locations have not yet been verified against the original strategy.",
    },
  },
  {
    id: 3,
    overview: {
      kind: "interpretation",
      text: "This objective can be understood as a focus on relationships that support youth ideas and initiatives. It raises the question of how young people and potential partners can work together while keeping youth perspectives and leadership meaningful.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "Different partners can bring different strengths: community knowledge, technical skills, experience or connections. Working together means being clear about the shared purpose, who makes decisions and what each person contributes. A partnership should be more than putting a youth organisation’s name on a project.",
    },
    activitiesAndCommitments: {
      status: "unverified",
      placeholder:
        "Verification pending: the official partnership activities and commitments have not yet been checked against Objective 3. No named partnerships, agreements or programmes are claimed here.",
    },
    whyItMatters: {
      kind: "interpretation",
      text: "A promising youth-led idea may need skills or relationships that its founding team does not yet have. Collaboration can help close those gaps, but unequal partnerships can also push young people away from decisions about their own work. This objective matters because the quality of the relationship can be as important as the resources it brings.",
    },
    participation: {
      kind: "illustrative",
      suggestions: [
        "Identify the skills your community project is missing and look for peers with complementary experience.",
        "Draft a simple collaboration plan describing the shared aim, decision-making approach and contributions of each participant.",
        "Discuss how young people can retain a meaningful voice when working with a more established organisation.",
      ],
    },
    stakeholderRoles: {
      status: "unverified",
      placeholder:
        "Verification pending: the strategy’s stated responsibilities for youth organisations and potential partners have not been checked. The examples here do not imply an agreement, obligation or endorsement by any organisation.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 3: Youth-led and Youth-oriented Partnerships",
      verification: "unverified",
      pages: null,
      note: "The objective-specific activities, roles and source page locations have not yet been verified against the original strategy.",
    },
  },
  {
    id: 4,
    overview: {
      kind: "interpretation",
      text: "This objective can be understood as a focus on developing people: the skills, experience and capacity that help young Africans contribute to public health through different professional and community pathways.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "An interest in public health can grow through learning, practice and guidance. That might involve research, data, communication, technology or clinical work. The question here is how a young person can move from wanting to contribute to developing the capabilities needed to do useful work.",
    },
    activitiesAndCommitments: {
      status: "unverified",
      placeholder:
        "Verification pending: the official talent and workforce activities and commitments have not yet been checked against Objective 4. No training places, mentorship schemes, placements or recruitment commitments are asserted here.",
    },
    whyItMatters: {
      kind: "interpretation",
      text: "Motivation alone does not provide research skills, practical experience or professional guidance. Young people may need ways to build capabilities and understand where those capabilities can be useful. This objective matters because developing talent connects personal ambition with the practical work of strengthening public health; it does not itself promise a job or appointment.",
    },
    participation: {
      kind: "illustrative",
      suggestions: [
        "Choose one public health skill to develop and build a small learning plan around it.",
        "Practise with an openly available dataset or a health communication project, respecting privacy and research ethics.",
        "Seek feedback from a lecturer, experienced practitioner or peer on your learning goals and a piece of work.",
      ],
    },
    stakeholderRoles: {
      status: "unverified",
      placeholder:
        "Verification pending: the official responsibilities of education, training and public health stakeholders must be confirmed from the strategy. No institution is represented as offering a course, placement or mentorship opportunity.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 4: Talent and Workforce Development",
      verification: "unverified",
      pages: null,
      note: "The objective-specific activities, roles and source page locations have not yet been verified against the original strategy.",
    },
  },
  {
    id: 5,
    overview: {
      kind: "interpretation",
      text: "This objective can be understood as a focus on the financial support and sustainability of youth-led initiatives: what it takes for an idea to be resourced and for useful work to continue over time.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "An idea needs more than enthusiasm. A team needs to understand what its work will cost, how resources will be managed and what happens when initial support ends. The question here is how youth-led initiatives can become financially prepared and sustainable—not where to claim an available grant.",
    },
    activitiesAndCommitments: {
      status: "unverified",
      placeholder:
        "Verification pending: the official financing activities and commitments have not yet been checked against Objective 5. No funds, grants, funding amounts, eligibility rules or application deadlines are claimed here.",
    },
    whyItMatters: {
      kind: "interpretation",
      text: "Youth-led work can be difficult to sustain when teams rely entirely on unpaid time or short-term support. Understanding costs and planning for continuity can help turn an idea into a more credible initiative. This objective matters because financial readiness and sustainability affect whether useful work can continue; the strategy’s financing theme is not evidence that funding is currently available.",
    },
    participation: {
      kind: "illustrative",
      suggestions: [
        "Prepare a simple budget for a small youth-led health idea, including the time and resources it would require.",
        "Write a clear problem statement and explain who could benefit from the proposed work.",
        "Consider how an initiative could continue after initial support, and learn basic financial record-keeping.",
      ],
    },
    stakeholderRoles: {
      status: "unverified",
      placeholder:
        "Verification pending: the strategy’s stated roles for financing and supporting youth-led initiatives have not been checked. No funding partner is assigned a commitment or represented as accepting applications.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 5: Financing Youth-led Initiatives",
      verification: "unverified",
      pages: null,
      note: "The objective-specific activities, roles and source page locations have not yet been verified against the original strategy.",
    },
  },
];
