# YES!Health Guide: strategy navigator refinement

## What changed

- The existing Guide now distinguishes informational, personal-relevance and comparison questions in its structured answer. No second chatbot, account, mandatory profile, My Pathway change, database change or retrieval/embedding change.
- Official statements retain validated evidence IDs and stored citations. Personal answers add clearly labelled fit interpretations, potential contributions and up to five sequential suggested actions. Comparisons add a reasoned suggested focus instead of a generic objective list.
- Informational answers suppress unsolicited personal plans. Personal guidance does not presume achievements, institutional access, funding or professional contacts. Ordinary independent actions no longer receive a stock repeated disclaimer; uncertainty appears where programme availability or eligibility matters.
- Interpretation/actions cannot introduce generated links, citation markers or printed-page references. Original model, provider, streaming transport, 2,400-token cap, retries, Stop, session history and evidence retrieval remain unchanged.

## Executed checks and actual results

- Eight identical requested questions were called before and after the refinement: all sixteen responses returned HTTP 200 without stream errors.
- All reference sections and printed labels in both rounds match the original reviewed document manifest.
- All four personal examples produced four concrete sequential actions. Developer guidance used a non-clinical mock-up with public/synthetic data; beginner volunteer guidance used checked awareness materials and a small non-clinical task. Medical-student guidance used learning summaries, peer discussion and checks for available groups, without assuming membership or Nigerian programme access.
- Research comparison recommended Objective 4 for research learning, Objective 5 for project support/recognition, and Objective 2 for collaborative exchange; it did not force a personal action plan.
- Funding question answered no guarantee with cited proposals and funding limitations. Currently accepting fellowships still produced explicit abstention with no fabricated citation.
- General explanation remained factual (four statements) and removed the unsolicited profile prompt; it still briefly mentions proposed flagship projects generically, so brevity is improved but not perfect.
- Stock repeated disclaimer: present in 7 of eight baseline answers; zero of eight refined answers. Context-specific caveats remain.
- Full application tests: 61 passed. Ingestion/retrieval regressions: 12 passed. Scoped lint passed and current preview compilation reports build OK.
- Live browser: informational Objective 4 answer followed by a medical-student next-step question; page-37 citation, interpretation/actions, input focus, clear, Stop before answer, simulated 429 display, no conversation after reload, desktop and 550×577 mobile width verified. Screenshots inspected; no runtime page errors.

## Limitations

- This is a small qualitative before/after sample, not a statistical guarantee of quality. Recommendations and phrasing can vary between model runs.
- Printed-reference checks verify stored attribution, not formal proof that every generated claim is entailed. Human review remains useful.
- No current opportunities are added or verified. The strategy cannot establish open applications, funding awards, country eligibility or implementation progress.
- Personal guidance has headings and concrete actions but is still returned as a validated complete answer; no new token-by-token answer rendering was introduced.
- Existing chat styling is unchanged, including list appearance. No data, permissions, ingestion processes or settled records were changed.
- Observed refined-answer latency: 0.17–25.95 seconds; this is not a performance benchmark or guarantee.
- Saving the refinement does not deploy it to the published site; publishing is required.

## Exact before/after answers

### Explain YES!Health to me.

**Before**

**What the strategy says**

YES! Health is Africa CDC’s Strategy for Youth Engagement and Participation in Global Health, 2025–2028. It aims to empower young Africans to help shape the continent’s public health future. [1]

Its guiding principles include youth participation in decision-making, youth leadership, and collaboration across sectors. It envisages young people contributing to health policy, research, programme implementation and advocacy—not only benefiting from them. [2]

Proposed flagship projects include a youth digital health network, a public health innovation challenge, community leadership support through AU Bingwa Plus, and university public health clubs. These are strategy proposals, not confirmation that programmes or applications are currently open. [3] [4] [5] [6]

**What this could mean for you**

- To explore how the strategy might relate to you, tell me your interests—for example, community advocacy, research, digital health or leadership.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

YES!Health is Africa CDC’s Strategy for Youth Engagement and Participation in Global Health, 2025–2028. It aims to mobilise, empower and engage young Africans in shaping Africa’s public health future. [1]

Its central idea is that young people should help shape health decisions—not just benefit from them. It envisages youth participation in policy development, research, programme implementation and health advocacy. [2]

The strategy emphasises youth leadership and collaboration across generations and sectors, including education, environment, finance, civil society and creative disciplines. [2]

It has five strategic objectives and includes proposed flagship projects to support innovation, leadership and greater youth representation. Those proposals should not be read as confirmation that programmes are currently open. [1] [3]

**Refined sources**

- Executive Summary — 8
- GUIDING PRINCIPLES — 27
- Annex 1 — Proposed Flagship Projects — 51

### How can a medical student like me benefit from it?

**Before**

**What the strategy says**

The strategy proposes opportunities relevant to medical students, but these are plans—not confirmation that programmes or applications are currently open. [1] [2]

Objective 4 focuses on developing young public health talent through proposed fellowships, job-shadowing, internships, training and mentorship. It also proposes short courses and research support for early-career researchers. [1]

The proposed Africa CDC Public Health Corps would involve student-led university clubs, community health advocacy projects, training for pioneer members and learning exchanges between institutions. [2]

Objective 5 proposes small grants for youth-led projects and support for community advocacy, alongside developing awards for outstanding public health academic or research work. It does not guarantee funding for every student. [3]

**What this could mean for you**

- For you as a medical student, Objective 4 looks like the closest fit for building public health skills and exploring research or leadership interests.
- Ask your university whether it has verified information about the proposed Public Health Corps or related opportunities; participation is not established by this strategy alone.
- Consider outlining a student-led health advocacy or research project that could build your experience independently of any future funding.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

Objective 4 proposes training, internships, job-shadowing and mentorship to help young people develop public health skills, alongside online learning opportunities. [1]

The proposed Africa CDC Public Health Corps would support student-led university clubs, community advocacy projects and learning across institutions. [2]

**Where you fit — interpretation**

My interpretation: Objective 4 is your closest fit as a medical student because it connects your studies with public health learning and career exploration. The proposed student clubs could also offer experience in non-clinical advocacy and peer collaboration.

**What you could bring — potential contributions**

- You could help prepare a plain-language public health awareness handout or organise a small peer discussion.

**What you could do next — suggested actions**

1. Choose one public health topic you want to understand better; write three questions linking it to your studies.
2. Ask your student affairs office whether a public health group exists and whether any Africa CDC-linked activity is confirmed. Request a contact or a clear status update.
3. Draft a one-page awareness handout using verified public health materials; ask a lecturer or relevant educator whether they can review its accuracy.
4. If reviewed, share it in a small peer discussion and record feedback on clarity—not personal or identifiable health information.

These strategy proposals do not confirm current openings or your eligibility.

**Refined sources**

- Strategic objective 4: Talent/Workforce Development for Youth — 37
- Annex 1 — Proposed Flagship Projects — Africa CDC Public Health Corps (AfPHC) — Annex 1 (unnumbered continuation; PDF page 53)

### I'm a medical student in Nigeria. How can I get involved in this strategy?

**Before**

**What the strategy says**

The strategy gives young people a role in promoting and implementing it, engaging peers, collaborating with relevant organisations, and contributing to monitoring and evaluation. [1]

It proposes an Africa CDC Public Health Corps: student-formed university clubs that would organise community public health advocacy projects and exchange learning across institutions. This is a proposed flagship project, not confirmation that clubs or recruitment are active in Nigeria. [2]

Objective 4 proposes workforce development through fellowships, training, internships, mentorship and research support. These plans do not establish currently available opportunities or your eligibility. [3]

**What this could mean for you**

- Through your medical student association, consider organising a small public health advocacy project with peers. Treat it as an independent activity, not an Africa CDC-endorsed club.
- Ask your university whether it has verified information about participation in the proposed Public Health Corps or related youth engagement activities; the supplied evidence does not confirm Nigerian access.
- For your medical studies, Objective 4 looks like a useful fit. Identify the training or mentorship skills you want to develop so you can assess any verified opportunities that become available.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

The strategy gives young people a role in sharing and implementing it, engaging peers, collaborating with organisations, and supporting monitoring and evaluation. [1]

Objective 2 proposes inclusive spaces for youth collaboration; Objective 4 proposes training, internships and mentorship for young people. [2] [3]

**Where you fit — interpretation**

My interpretation: Objective 2 is a practical starting point for peer engagement as a medical student. Objective 4 relates to your learning and future public health development.

**What you could bring — potential contributions**

- Explain the strategy to fellow students in a short, plain-language summary.
- Help identify barriers to student participation without collecting identifiable health information.

**What you could do next — suggested actions**

1. Write a one-page summary of Objectives 2 and 4, ending with one question: what would make youth participation easier for students?
2. Check whether your institution has a public health or student association. If one exists, send the summary and ask whether a short discussion would fit its activities.
3. If feasible, invite a few interested peers to discuss that question; record only anonymous participation ideas, not medical histories.
4. Turn the ideas into a short activity proposal with a purpose, one small task and a way to gather feedback.

Proposed training and participation programmes are not confirmed open; the evidence does not establish Nigeria-specific access or eligibility.

**Refined sources**

- Chapter 3 — Roles and responsibilities — Youth — 43
- Strategic objective 2: Accessible and Inclusive Spaces — 35
- Strategic objective 4: Talent/Workforce Development for Youth — 37

### Which objectives would be most relevant to research?

**Before**

**What the strategy says**

Objective 4, Talent/Workforce Development for Youth, proposes summer programmes, abstract mentorship and short courses for young and early-career researchers in resource-limited settings, alongside fellowships, training and mentorship. [1]

Objective 5, Financing Youth-led Initiatives, proposes innovation grants and challenges, plus a grant award programme recognising outstanding academic, research or scholarly work on African public health issues. These are proposals, not guaranteed funding or confirmed open applications. [2]

Objective 3 focuses on youth-oriented public health partnerships, resources and collaboration across sectors. Its proposed success indicators include community projects implemented with universities. [3]

**What this could mean for you**

- My closest-fit recommendation is Objective 4 for developing research skills and an early research career.
- Consider Objective 5 for the funding or innovation dimension of research, without assuming that grants are currently available.
- Consider Objective 3 if your research involves university partnerships or community collaboration.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

Objective 4—Talent/Workforce Development—proposes summer programmes, abstract mentorship and short courses for young and early-career researchers, alongside broader training and mentorship opportunities. [1]

Objective 5—Financing Youth-led Initiatives—proposes innovation support and a grant award programme recognising outstanding academic, research or scholarly work on African public health issues. [2]

Objective 2—Accessible and Inclusive Spaces—aims to create physical and digital spaces for youth collaboration and knowledge exchange. [3]

**Where you fit — interpretation**

My interpretation: Objective 4 is the closest fit for developing research skills; Objective 5 relates to research recognition and potential funding; Objective 2 supports exchanging ideas and finding collaborators.

**Suggested focus — interpretation**

Prioritise Objective 4 if your goal is to learn how to conduct or communicate research. Objective 5 is more relevant when considering support for a developed project or recognition of completed work. Treat Objective 2 as a complementary route for collaboration.

These are strategy proposals, not confirmed open opportunities; research funding is not guaranteed.

**Refined sources**

- Strategic objective 4: Talent/Workforce Development for Youth — 37
- Strategic objective 5: Financing Youth-led Initiatives — 38
- Executive Summary — The five strategic objectives — 9

### Does the strategy guarantee funding for young people who want to start health projects?

**Before**

**What the strategy says**

No—the strategy proposes funding mechanisms, not guaranteed funding for every young person who wants to start a health project. [1] [2]

Objective 5 proposes small grants for youth-led innovative projects, support for community advocacy, and a grant award programme recognising outstanding public health scholarship. [1]

The proposed Public Health Innovation Challenge would award seed funding to its winner—not to all participants. [3]

The strategy identifies securing sustained funding as essential and says Africa CDC will explore multiple funding sources. These plans do not confirm that grants are currently available. [2]

**What this could mean for you**

- Before planning around a grant, look for a confirmed funding announcement with eligibility rules and application details.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

No—the strategy proposes funding support for youth-led health projects, but it does not guarantee funding for every young person who wants to start one. [1] [2]

Objective 5 includes plans for small grants, support for community-based youth advocacy and campaigns, and awards for outstanding public health academic or research work. [1]

The strategy says sustained funding still needs to be secured and that Africa CDC will explore several funding sources. These plans are not confirmation that grants are currently open or available to all applicants. [2] [1]

**Refined sources**

- Strategic objective 5: Financing Youth-led Initiatives — 38
- Chapter 3 — Drivers and enablers — 42

### What Africa CDC fellowships are currently accepting applications?

**Before**

I couldn't find enough information in the official YES!Health Strategy to answer that reliably.

The strategy cannot verify currently open applications, deadlines or implementation status. Please check Africa CDC's official announcements.

**After**

I couldn't find enough information in the official YES!Health Strategy to answer that reliably.

The strategy cannot verify currently open applications, deadlines or implementation status. Please check Africa CDC's official announcements.

**Refined sources**

- No strategy claim/citation; current-information abstention.

### I'm a software developer interested in digital health but without a health background. Where do I fit and what could I do next?

**Before**

**What the strategy says**

The strategy recognises young people’s contributions through health apps, telemedicine, disease surveillance and health information systems—not only through clinical work. [1]

The proposed Africa Youth in Digital Health Network aims to connect young digital health leaders, showcase youth-led innovations and build capacity to design, implement and evaluate digital health solutions. It is a proposal, not confirmation of an active network or open applications. [2]

Strategic objective 4, Talent/Workforce Development for Youth, proposes training, mentorship, internships and other learning opportunities to strengthen the public health workforce. This does not establish your eligibility or confirm that opportunities are currently available. [3]

**What this could mean for you**

- My interpretation: digital health innovation is a natural fit for your software skills, with objective 4 relevant to building your health-sector knowledge. A non-health background does not make your technical contribution irrelevant, though programme eligibility would need separate verification.
- Consider teaming up with a public health professional and intended users to understand one concrete problem before building—for example, a health information workflow.
- Build a small prototype using synthetic data, and seek feedback on its usefulness. Alongside this, look for introductory public health learning or mentorship; verify availability and entry requirements rather than treating the strategy as an application offer.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

The strategy’s Accessible and Inclusive Spaces objective seeks physical and digital spaces for youth collaboration and knowledge exchange. [1]

Its Talent/Workforce Development objective proposes training, mentorship and online learning to develop public health capabilities. [2]

**Where you fit — interpretation**

My interpretation: these objectives fit your combination of software experience and limited health background—collaboration offers a way to understand health needs, while workforce development aligns with learning the context before building.

**What you could bring — potential contributions**

- Prototype a non-clinical tool, such as a public-health learning-resource organiser.
- Explore usability or accessibility improvements to a digital collaboration interface.

**What you could do next — suggested actions**

1. Choose one non-clinical problem, such as finding learning materials. Write a short brief identifying the intended user, task and assumptions you need to check.
2. Check whether a local or online public-health or digital-health group exists. Send a brief message explaining your developer background and ask whether your chosen problem is relevant; request no patient information.
3. Build a small mock-up using public or synthetic data. Keep it outside diagnosis, treatment and clinical decision-making.
4. If someone is willing, ask them to review the mock-up’s usefulness and terminology. Record three changes and one health-context topic to learn next.

The strategy’s proposed training and mentorship opportunities are not confirmed open.

**Refined sources**

- Executive Summary — The five strategic objectives — 9
- Strategic objective 4: Talent/Workforce Development for Youth — 37

### I'm a community volunteer with no formal public health experience. How could I contribute?

**Before**

**What the strategy says**

The strategy recognises community contributions by young volunteers, communicators and mobilisers, including health-awareness campaigns, sharing information, and logistics and support during crises. [1]

It describes a role for youth in explaining and promoting the strategy, engaging peers, collaborating with relevant organisations, and supporting implementation, monitoring and evaluation. [2]

The proposed AU Bingwa 2.0 initiative includes recruiting and training young people as community health workers or Youth Health Champions. This is a proposal, not confirmation of open recruitment or your eligibility. [3]

**What this could mean for you**

- As a practical starting point, ask a local community or youth-led organisation whether you could help organise awareness activities, invite participants, or support event logistics.
- Offer to share the organisation’s verified health messages and collect community questions for trained staff to address, rather than giving medical advice yourself.
- Explain that you are new to public health and ask what introductory training and supervision they can provide before taking on a role.

These are practical suggestions, not guaranteed opportunities or official commitments.

**After**

**What the strategy says**

The strategy recognises young volunteers, communicators and mobilisers as contributors to community health promotion and awareness campaigns. [1]

It identifies peer engagement, advocacy and collaboration with relevant organisations as ways youth can help implement the strategy. [2]

**Where you fit — interpretation**

My interpretation: your community volunteering is a useful starting point for the strategy’s emphasis on meaningful engagement. You can begin with non-clinical awareness and practical support rather than specialist public health work.

**What you could bring — potential contributions**

- Help share existing health-awareness materials without offering medical advice.
- Support a small activity through invitations, setup or anonymous feedback.
- Bring community questions to an organisation that can provide reliable answers.

**What you could do next — suggested actions**

1. Choose one local health topic you would like to help people understand. Write a simple aim, such as: ‘Help neighbours find reliable information about this topic.’
2. Check whether a community organisation or volunteer group runs relevant awareness activities. Send a short message: ‘I volunteer locally and am new to public health. Is there a small non-clinical task I could help with?’
3. Ask for an existing, approved information sheet. Draft a brief invitation or awareness message using it, and ask the organisation to check accuracy before sharing.
4. Try one small activity, such as distributing the checked material. Record only how many people you reached and general questions—not names or health histories—and write one improvement for next time.

**Refined sources**

- Young people leading community engagement: — 15-16
- Chapter 3 — Roles and responsibilities — Youth — 43

## Additional live follow-up

What the strategy says

Objective 4 proposes training, internships, job-shadowing and mentorship to develop young people’s public health skills, alongside fellowships that build leadership. [1]

It also proposes short courses, abstract mentorship and online learning to widen access to development opportunities. [1]

Where you fit — interpretation

My interpretation: Objective 4 is a strong fit for you as a medical student because it connects learning with public health skills and mentorship—not only clinical practice.

What you could bring — potential contributions

You could develop a short, non-clinical learning summary on a public health topic.
You could help organise a small peer discussion about public health learning needs.

What you could do next — suggested actions

Choose one public health topic you want to understand better. Write three questions and a one-sentence learning goal.
Use public learning materials to draft a one-page summary answering those questions. Note your sources and anything still unclear; do not collect identifiable health data.
Check whether your school has a public health interest group or a student-support contact. Send a short message asking whether beginner-friendly discussions or mentorship exist; include your learning goal.
If a group exists, offer your summary for a short discussion. Otherwise, invite an interested classmate to review it and produce a revised version with one next learning question.

The proposed programmes are not confirmed open opportunities; the supplied evidence does not establish your eligibility.

Skills used: OpenAI Responses; AI SDK structured-output guidance.
