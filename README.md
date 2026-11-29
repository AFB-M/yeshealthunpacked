# YES!Health Unpacked

### Discover it. Understand it. Find your place. Act on it.

**YES!Health Unpacked** is an independent, AI-powered continental platform that helps young Africans discover, understand, navigate, and engage with the Africa CDC Strategy for Youth Engagement and Participation in Global Health (YES!Health), 2025–2028.

The platform transforms a continental youth health strategy into an accessible, personalized, and actionable experience—helping young people from different educational, professional, and social backgrounds understand where they fit and how they can contribute to improving health across Africa.

**Live Platform:** https://yeshealthunpacked.lovable.app/

---

## The Problem

Africa's young people have enormous potential to shape the continent's health future. However, strategic documents and institutional frameworks can be difficult to navigate, particularly for young people who are unfamiliar with public health institutions, policy processes, or existing youth engagement structures.

Even when relevant opportunities and participation pathways exist, young people may struggle to understand:

- What the strategy means for them.
- Which objectives relate to their background and interests.
- How they can contribute without necessarily having a public health background.
- Where to find relevant networks, programmes, training, and opportunities.
- What practical steps they can take to participate in youth health development.

The result is a gap between strategic ambition and meaningful youth participation.

## Our Solution

YES!Health Unpacked bridges this gap through an AI-powered strategy navigation and youth engagement platform.

Rather than simply presenting the YES!Health strategy as a downloadable document, the platform helps users interact with its content, understand its objectives, explore their potential contributions, and identify practical ways to get involved.

It is designed for young Africans across disciplines, including:

- Medical and healthcare students.
- Public health practitioners.
- Researchers and academics.
- Software developers and technology professionals.
- Community volunteers.
- Youth advocates and leaders.
- Entrepreneurs and innovators.
- Students and young professionals from other disciplines.

Our goal is to make youth participation in African health development more accessible, understandable, and actionable.

## Core Experience

The platform follows four connected stages:

**Discover → Understand → Connect → Act**

### 1. Discover — Explore the Strategy

Explore the Africa CDC YES!Health Strategy through an accessible, structured interface.

Users can navigate its five strategic objectives, understand the strategy's guiding principles, and discover its proposed approaches to strengthening youth participation in global health.

### 2. Understand — AI Guide

The AI Guide allows users to ask questions about the YES!Health Strategy using natural language.

Built on a retrieval-augmented generation (RAG) architecture, it provides:

- Strategy-grounded answers.
- Contextual explanations of strategic objectives.
- Relevant source citations and page references.
- Personalized explanations of how different backgrounds relate to the strategy.
- Practical suggestions for engagement.
- Appropriate handling of questions that cannot be answered from available evidence.

The AI Guide distinguishes between what the strategy explicitly states and recommendations generated to help users interpret and act on it.

### 3. Connect — My Pathway

My Pathway is an AI-powered personalization feature that helps young Africans discover where they could fit within YES!Health.

Users can optionally provide information about:

- Their country or location.
- Their educational or professional background.
- Their interests.
- Their skills and experience.
- Their aspirations.
- Their preferred ways of contributing.

The platform generates a personalized pathway containing:

- A suggested pathway and overview.
- Relevant YES!Health objectives and explanations.
- Potential areas of contribution.
- Skills and knowledge areas to develop.
- Three to five practical next steps.
- Relevant resources where verified matches exist.

The experience is designed for anonymous use without mandatory account creation or email submission.

Personalized objective alignments are interpretations based on the user's profile, not official rankings or assignments from Africa CDC.

### 4. Act — Take Action

Take Action is the platform's resource-discovery component.

It is designed to help users explore relevant:

- Youth health networks.
- Fellowships and leadership programmes.
- Training and courses.
- Mentorship opportunities.
- Research initiatives.
- Funding and grants.
- Youth participation programmes.
- Volunteering and community initiatives.
- Conferences and events.

The directory distinguishes evergreen resources from time-sensitive opportunities. Listings should be supported by credible sources, with application status and deadlines verified before being presented as current.

The resource directory is being developed further.

---

## Understanding the YES!Health Strategy

The platform is built around the five objectives of the Africa CDC Strategy for Youth Engagement and Participation in Global Health (YES!Health), 2025–2028.

| Objective | Strategic focus |
|---|---|
| Objective 1 | Architectures for Youth Engagement |
| Objective 2 | Accessible and Inclusive Spaces |
| Objective 3 | Youth-led and Youth-oriented Partnerships |
| Objective 4 | Talent and Workforce Development |
| Objective 5 | Financing Youth-led Initiatives |

The strategy also emphasizes eight guiding principles:

1. Youth engagement.
2. Youth leadership.
3. Multisectoral approach.
4. Collaboration.
5. Innovation.
6. Gender balance.
7. Inclusion.
8. Regional spread.

YES!Health Unpacked uses these strategic foundations to help users understand the strategy and explore meaningful pathways for participation.

## Technology and Architecture

The platform uses a modern web application architecture with AI-powered retrieval and generation.

### Frontend and Application

- Lovable — Application development and interface implementation.
- React-based web application.
- Responsive user interface.
- Component-based architecture.

### Backend and AI

- Lovable Cloud backend infrastructure.
- Server-side AI integration.
- Retrieval-Augmented Generation (RAG).
- Semantic search and vector embeddings.
- Strategy document ingestion and retrieval.
- Grounded response generation with citations.

### Knowledge Base

The initial knowledge base is built from the official YES!Health strategy document.

The implemented knowledge infrastructure includes:

- Parsed strategy document.
- Structured document chunks.
- Vector embeddings.
- Five strategic objective records.
- Semantic retrieval.
- Source and page-reference metadata.

The current reported ingestion contains 75 document chunks with 75 corresponding embeddings.

The retrieval system is designed to provide relevant strategy evidence to the AI Guide and personalized pathway generation.

### Data and Privacy

The initial My Pathway implementation is designed around anonymous personalization.

- No mandatory registration.
- No compulsory email address.
- No requirement to provide personally identifying information.
- User profile and generated pathway are handled through browser/session state.
- Personal profiles and pathway results are not intended to be persistently stored in the database in this initial implementation.
- AI credentials remain server-side.

---

## Design Principles

YES!Health Unpacked is built around the following product principles:

**Accessibility:** Make a complex continental strategy understandable to young people regardless of academic or professional background.

**Personalization:** Recognize that young Africans have different skills, interests, experiences, and ways of contributing.

**Actionability:** Move beyond explanations to practical, realistic next steps.

**Evidence and credibility:** Ground strategy-related claims in the official document and avoid fabricating opportunities, programmes, or institutional commitments.

**Inclusivity:** Design for young people across countries, disciplines, and professional backgrounds.

**Privacy:** Make meaningful use possible without compulsory account creation or unnecessary personal data collection.

**Continental relevance:** Build for Africa, with Nigeria serving as an initial validation and pilot context rather than the product's geographic limit.

---

## Current Development Status

| Component | Status |
|---|---|
| Homepage and navigation | Implemented |
| Strategy Explorer | Implemented |
| Five objective pages | Implemented |
| Strategy knowledge base | Implemented |
| Semantic retrieval and embeddings | Implemented |
| AI Guide | Implemented |
| AI Guide refinement | Implemented |
| My Pathway | Implemented |
| Profile editing and regeneration | Implemented |
| Session restoration and reset | Implemented |
| Responsive My Pathway experience | Tested |
| Take Action directory | Further development required |
| Live deployment validation | Pending latest publishing and manual testing |
| Continental user validation | Planned |

Development reports from Lovable recorded 73 passing tests following the AI Guide refinement and 85 passing tests following My Pathway implementation. Six distinct user profiles were also used to evaluate pathway personalization. These are reported implementation test results, not an independent external audit.

---

## Roadmap

### Phase 1 — Core Platform
- [x] Develop the main platform experience.
- [x] Build the strategy exploration interface.
- [x] Establish the strategy knowledge base.
- [x] Implement semantic retrieval.
- [x] Connect the AI Guide.
- [x] Refine AI responses for practical guidance.
- [x] Implement personalized My Pathway experience.

### Phase 2 — Action and Validation
- [ ] Complete the Take Action resource directory.
- [ ] Curate and verify relevant youth health resources.
- [ ] Conduct end-to-end live platform testing.
- [ ] Validate citations and AI-generated pathways.
- [ ] Collect feedback from young Africans across different backgrounds.
- [ ] Refine the platform based on user feedback.

### Phase 3 — Launch and Growth
- [ ] Prepare for broader continental deployment.
- [ ] Establish relationships with relevant youth networks and organizations.
- [ ] Expand the verified resource directory.
- [ ] Explore institutional and ecosystem partnerships.
- [ ] Evaluate user engagement and platform impact.
- [ ] Continuously improve accessibility and personalization.

---

## Intended Impact

YES!Health Unpacked aims to contribute to a more informed, connected, and engaged generation of young Africans in global health.

Its intended outcomes include:

- Increased awareness and understanding of the YES!Health Strategy.
- Improved access to information about youth participation in health.
- Better understanding of how different disciplines can contribute to African health development.
- More accessible pathways into research, advocacy, innovation, leadership, and community engagement.
- Improved discovery of relevant youth health resources and opportunities.
- Stronger connections between young people and the broader African health ecosystem.

The platform's impact will be evaluated through real-world user engagement, feedback, and evidence of meaningful participation.

## Official References

**Africa CDC — YES!Health Strategy**

- [Official Strategy Page](https://youth.africacdc.org/yeshealth-strategy/)
- [Download the Official YES!Health Strategy (PDF)](https://youth.africacdc.org/wp-content/uploads/2025/10/EN_YES-Health.pdf)

## Important Disclaimer

YES!Health Unpacked is an independent, youth-focused digital platform developed to improve access to and understanding of the Africa CDC YES!Health Strategy.

It is **not affiliated with, endorsed by, or officially operated by Africa CDC**.

References to strategic objectives, proposed initiatives, programmes, or funding mechanisms are intended to explain the official strategy. Their inclusion does not imply that applications are open, funding is guaranteed, or participation is automatically available.

Users should consult official institutional sources to verify programme details, eligibility requirements, deadlines, and application status.

---

## Contributing

We welcome feedback and ideas that can help make YES!Health Unpacked more useful, accessible, and relevant to young Africans.

Potential areas for contribution include:

- Improving accessibility and usability.
- Identifying credible youth health resources.
- Reviewing strategy explanations for clarity.
- Suggesting relevant youth engagement pathways.
- Providing feedback on AI-generated explanations.
- Supporting user testing and continental validation.

For collaboration or feedback, please use the project's official communication channels.

---

## Vision

**A future where every young African, regardless of their background or discipline, can understand where they fit in the continent's health agenda and has a practical pathway to contribute.**

**YES!Health Unpacked — Discover it. Understand it. Find your place. Act on it.**
