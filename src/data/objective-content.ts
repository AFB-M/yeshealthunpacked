import { strategyPdf } from "@/data/strategy";

export type OfficialSection =
  | { status: "unverified"; placeholder: string }
  | { status: "verified"; statements: string[]; sourceUrl: string; pages: number[] };

type Interpretation = { kind: "interpretation"; text: string };
type Participation = { kind: "illustrative"; suggestions: string[] };

export type ObjectiveContent = {
  id: number;
  overview: { kind: "strategy"; text: string };
  plainLanguage: Interpretation;
  activitiesAndCommitments: OfficialSection;
  whyItMatters: Interpretation;
  participation: Participation;
  stakeholderMapping: Interpretation;
  reference: {
    url: string;
    section: string;
    verification: "verified";
    pages: number[];
    note: string;
  };
};

// Official intent and proposals checked against the English PDF, printed pp. 34–38.
// Interpretations and participation suggestions are editorial, not official appointments.
// Proposed programmes are not evidence of current operations or open applications.
// Keep cross-cutting official responsibilities separate from objective-specific mappings.
export const sharedStakeholderRoles = {
  scope: "cross-cutting" as const,
  status: "verified" as const,
  sourceUrl: strategyPdf,
  pages: [43, 44],
  actors: [
    {
      name: "Africa CDC",
      page: 43,
      responsibility:
        "Oversees execution, planning, monitoring and reporting; facilitates physical and digital participation forums; secures resources, engages stakeholders and fosters partnerships; promotes uptake across Member States.",
    },
    {
      name: "Young people",
      page: 43,
      responsibility:
        "Help amplify and implement the strategy, engage peers, mobilise resources and support execution, monitoring and evaluation. Collaborate with relevant organisations and advocate for Member States to adapt and integrate the action plan.",
    },
    {
      name: "Africa CDC Youth Advisory Team for Health (YAT4H)",
      page: 43,
      responsibility:
        "Represents African youth and advises Africa CDC leadership on inclusive, meaningful participation in implementing the strategy. Supports timely implementation, a transparent and responsive approach, and monitoring and evaluation.",
    },
    {
      name: "African Union Commission",
      page: 43,
      responsibility:
        "Raises awareness among youth and integrates the strategy into the Commission’s Youth Engagement Strategy. Through the Women, Gender and Youth Directorate, supports mainstreaming youth engagement and leadership in Africa CDC activities.",
    },
    {
      name: "Member States",
      page: 44,
      responsibility:
        "Align implementation with national priorities and contexts, involve young people in national public health programmes and the New Public Health Order, and align national youth policies with the strategy’s principles and objectives.",
    },
    {
      name: "International and local partners",
      page: 44,
      responsibility:
        "Provide technical assistance, especially in hard-to-reach communities; help mobilise resources; support monitoring and evaluation; identify implementation gaps and recommend ways to address them.",
    },
  ],
};
export const objectiveContent: ObjectiveContent[] = [
  {
    id: 1,
    overview: {
      kind: "strategy",
      text: "Establish structures within Africa CDC to coordinate youth engagement and make it part of the organisation’s programmes, divisions and activities.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "A seat at the table is only useful if there is a meaningful way to contribute. Think about who gets invited into health discussions, how their input is considered and whether they hear what happened next. The question here is how participation becomes part of the way institutions work, rather than a one-off invitation.",
    },
    activitiesAndCommitments: {
      status: "verified",
      statements: [
        "Implement a comprehensive strategy to mobilise, meaningfully engage and empower young people.",
        "Commit human and financial resources to deliver and mainstream youth engagement across Africa CDC programmes, divisions and activities.",
        "Report on the state of youth engagement in public and global health in Africa at the Conference on Public Health in Africa (CPHIA).",
        "Institutionalise the Youth Advisory Team for Health (YAT4H), with regular recruitment and involvement in policy decisions on youth and health; embed it in the Youth Programme’s architecture.",
        "Prioritise youth involvement at all stages of implementing and managing knowledge from the Africa CDC Strategic Plan.",
      ],
      sourceUrl: strategyPdf,
      pages: [34],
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
    stakeholderMapping: {
      kind: "interpretation",
      text: "This objective connects youth participation with Africa CDC’s institutional coordination and the YAT4H’s advisory role. This is an explanatory connection; the broader responsibilities below apply across the strategy, not as newly assigned duties for this objective.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 1: Architectures for Youth Engagement",
      verification: "verified",
      pages: [34],
      note: "Objective intent and proposed actions checked against the official English PDF. Shared implementation responsibilities are described separately on printed pages 43–44. These proposals do not confirm current programme availability.",
    },
  },
  {
    id: 2,
    overview: {
      kind: "strategy",
      text: "Make physical and digital spaces accessible and inclusive so that young people can participate meaningfully, collaborate and exchange knowledge.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "An open invitation does not make a space accessible to everyone. Travel costs, connectivity, language, disability access and the way a discussion is organised can affect who takes part. The question here is whether young people with different circumstances can actually enter, feel welcome and contribute.",
    },
    activitiesAndCommitments: {
      status: "verified",
      statements: [
        "Convene virtual, hybrid and in-person youth engagement events to exchange knowledge and ideas.",
        "Establish sustainable, timely digital platforms and communication channels for sharing knowledge and resources, especially during public health emergencies and threats.",
        "Bring youth voices and knowledge into continental and global policy processes, including CPHIA, the United Nations General Assembly (UNGA) and the World Health Assembly (WHA).",
        "Support regional, national and subnational youth engagement strategies and youth involvement in health programmes and initiatives.",
        "Recognise and showcase outstanding young health professionals and advocates through awards and certifications.",
      ],
      sourceUrl: strategyPdf,
      pages: [35],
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
    stakeholderMapping: {
      kind: "interpretation",
      text: "Youth experiences can help explain access barriers, while Africa CDC, Member States and partners feature in the wider implementation framework. This is an explanatory mapping, not an objective-specific allocation of responsibility for events or platforms.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 2: Accessible and Inclusive Spaces",
      verification: "verified",
      pages: [35],
      note: "Objective intent and proposed actions checked against the official English PDF. Shared implementation responsibilities are described separately on printed pages 43–44. These proposals do not confirm current programme availability.",
    },
  },
  {
    id: 3,
    overview: {
      kind: "strategy",
      text: "Strengthen youth-oriented public health partnerships by providing resources and promoting collaboration with diverse, multisectoral stakeholders.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "Different partners can bring different strengths: community knowledge, technical skills, experience or connections. Working together means being clear about the shared purpose, who makes decisions and what each person contributes. A partnership should be more than putting a youth organisation’s name on a project.",
    },
    activitiesAndCommitments: {
      status: "verified",
      statements: [
        "Facilitate and sponsor continental youth-led public health networks, with examples including the AU Bingwa Initiative and the Youth in Digital Health Network.",
        "Work with universities to support youth-led networks across schools in developing and running community outreach projects.",
        "Encourage NGOs, philanthropic organisations and private-sector actors to partner with youth organisations and networks on public health projects.",
      ],
      sourceUrl: strategyPdf,
      pages: [36],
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
    stakeholderMapping: {
      kind: "interpretation",
      text: "Universities, youth networks, NGOs, philanthropic organisations and private-sector actors are named in this objective’s proposed partnership actions. The shared implementation roles below are broader responsibilities; they are not proof of any signed partnership or obligation by a named organisation.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 3: Youth-led and Youth-oriented Partnerships",
      verification: "verified",
      pages: [36],
      note: "Objective intent and proposed actions checked against the official English PDF. Shared implementation responsibilities are described separately on printed pages 43–44. These proposals do not confirm current programme availability.",
    },
  },
  {
    id: 4,
    overview: {
      kind: "strategy",
      text: "Expand the quantity and quality of the public health workforce through programmes that recruit, train, mentor and retain diverse young talent.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "An interest in public health can grow through learning, practice and guidance. That might involve research, data, communication, technology or clinical work. The question here is how a young person can move from wanting to contribute to developing the capabilities needed to do useful work.",
    },
    activitiesAndCommitments: {
      status: "verified",
      statements: [
        "Develop and expand tailored fellowships, including the Young Professionals Programme, to build public health expertise and leadership.",
        "Conduct an annual audit of public health expertise to identify workforce gaps and forecast investment needs, informing evidence-based scholarships for qualified young people.",
        "Provide job-shadowing, training, internships and mentorship in high-demand areas identified by the audit.",
        "Develop thematic summer programmes, abstract mentorship and short courses for young and early-career researchers in resource-limited settings.",
        "Use online learning, virtual meetings and audiovisual training materials to widen access to mentorship and training.",
      ],
      sourceUrl: strategyPdf,
      pages: [37],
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
    stakeholderMapping: {
      kind: "interpretation",
      text: "Young people’s learning needs and the wider public health workforce connect this objective to training and institutional support. This is an explanatory mapping, not a new assignment of recruitment, scholarship or mentorship duties to a particular provider.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 4: Talent/Workforce Development for Youth",
      verification: "verified",
      pages: [37],
      note: "Objective intent and proposed actions checked against the official English PDF. Shared implementation responsibilities are described separately on printed pages 43–44. These proposals do not confirm current programme availability.",
    },
  },
  {
    id: 5,
    overview: {
      kind: "strategy",
      text: "Develop and support sustainable continental and regional financing mechanisms for implementing youth-led programmes.",
    },
    plainLanguage: {
      kind: "interpretation",
      text: "An idea needs more than enthusiasm. A team needs to understand what its work will cost, how resources will be managed and what happens when initial support ends. The question here is how youth-led initiatives can become financially prepared and sustainable—not where to claim an available grant.",
    },
    activitiesAndCommitments: {
      status: "verified",
      statements: [
        "Allocate small grants for youth-led innovations and small-scale initiatives, including through proposed initiatives such as Bingwa Plus, and launch innovation challenges for homegrown solutions.",
        "Support community-based youth advocacy and public health campaigns with tools, resources and grants.",
        "Facilitate a grant award programme recognising outstanding academic, research or scholarly work by young people on African public health issues.",
      ],
      sourceUrl: strategyPdf,
      pages: [38],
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
    stakeholderMapping: {
      kind: "interpretation",
      text: "Youth-led teams and the strategy’s resource-mobilisation actors have a relevant connection to sustainable financing. This is an explanatory mapping, not a claim that any funder has committed an amount or opened a grant call.",
    },
    reference: {
      url: strategyPdf,
      section: "Strategic Objective 5: Financing Youth-led Initiatives",
      verification: "verified",
      pages: [38],
      note: "Objective intent and proposed actions checked against the official English PDF. Shared implementation responsibilities are described separately on printed pages 43–44. These proposals do not confirm current programme availability.",
    },
  },
];
