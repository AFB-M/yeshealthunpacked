# Grounded AI Guide — RAG V1 evaluation

## Implemented pipeline

- Existing /ask design retained; AI SDK session-only chat transport → same-origin POST /api/guide → input/history validation and contact-detail redaction → persisted access/rate-limit checks → original Gemini query embedding → existing hybrid verified-source retrieval → targeted completeness expansion → structured OpenAI answer → citation-ID validation → answer and clickable stored references.
- No login required. No conversations stored in Cloud or browser storage. Recent history is limited to ten messages with only text; clearing also drops the original objective context.
- Integration: Lovable AI Gateway, openai/gpt-6-astra Responses API, low reasoning, strict JSON schema, 2,400-token output budget, no automatic retries. Existing google/gemini-embedding-2 3,072-dimensional document vectors retained.
- Retrieval: existing weighted reciprocal-rank fusion, top 10 primary matches, maximum 18 evidence passages with directly retrieved policy, actor-role, objective, workforce and financing coverage. Shared responsibilities stay cross-cutting; no inferred objective duties.
- Generation is streamed upstream, while final prose is withheld until the complete structured answer passes citation validation. Reasoning summaries, when emitted, are streamed separately; loading and Stop remain available. User Stop aborts upstream work.
- Each official statement must name supplied evidence IDs. Unknown/missing IDs or generated page numbers cause abstention. Citation title/section/printed label/link come only from those stored passages. Unnumbered annex continuations are preserved.
- Insufficient/irrelevant evidence produces the required abstention. Current openings/deadlines are declined before generation. Grant proposals are explained without guarantees. Practical suggestions are separately labelled and cannot be official commitments.
- Anonymous requests limited to 20 per ten-minute HMAC-address bucket; safety tables have server-only access. Credit/provider/configuration blocks persist and are checked by chat and retrieval entry points. No automatic replay, alternate model/provider or probes. Owner must restore service access and explicitly clear pause before fresh work.

## Actual evaluation

- Twelve required question types plus a two-turn follow-up were called through the real service: 14 responses, HTTP 200, no generation errors. Every citation section and printed label matches the reviewed original manifest.
- Recorded latency range: 0.32–9.77 seconds; median 4.95 seconds. Latency is observed preview behavior, not a guarantee.
- Review found medical-student evidence too generic and the closest-fit interpretation placed in official statements. Workforce-page expansion and explicit interpretation instructions were added. Both affected requests were rerun successfully; Objective 4 now cites printed page 37 and personal alignment appears only under practical suggestions.
- Browser checks: starter question, follow-up, actual page-37 link, Stop before answer, clear/new conversation, input focus, simulated 429 display, no conversation after reload, context clearing, desktop and 550×577 mobile layout. Screenshots inspected; no runtime errors observed.
- Real database limiter test: first 20 requests accepted and 21st returned 429 (static current-info abstention, no generation charges); cross-origin 403 and invalid input 400 verified.
- Tests: 55 application tests and 12 ingestion/retrieval regression tests passed. Preview compilation clean; scoped lint passed. Persistent-denial/no-retry behavior tested with mocked provider responses, not an induced real account denial.
- Document integrity: 75 chunks, 75 embeddings, 3,072 dimensions, zero changed source-passage checksums. No PDF re-ingestion or document embedding regeneration.

## Remaining limitations

- Single static strategy cannot verify current applications, implementation progress, country-specific eligibility or guaranteed funding.
- Citation validation establishes reference identity and required attribution, not a formal proof that every model sentence is entailed; human review and broader held-out evaluation remain valuable.
- Full structured answer is shown after validation, not progressively token-by-token; waiting and explicit Stop are available throughout. Long network failures surface an error; no artificial timer abort or automatic paid retry.
- Reasoning was not emitted in the recorded successful gateway answers, so live reasoning-delta behavior was not observed; the separate reasoning renderer remains available.
- Hosted/published deployment is not changed by saving code; publish to deploy the new Guide. Account-credit exhaustion and actual provider denial were not intentionally triggered; their handling was unit-tested.
- Anonymous limiter depends on the hosting-supplied client-address header; without it the preview uses a shared fallback bucket. Rate-limit counters store hashes, never the raw address.

## Recorded questions and answers

### What are the five objectives of the YES!Health Strategy?

HTTP 200; 4.56 seconds.

**What the strategy says**

Architectures for Youth Engagement: Develop a framework to mainstream meaningful youth engagement in Africa CDC’s work and the New Public Health Order. [1]

Accessible and Inclusive Spaces: Create physical and digital spaces for active youth collaboration and knowledge exchange. [1]

Youth-led and Youth-oriented Partnerships: Empower youth-led public health partnerships and initiatives through collaboration and resource provision. [1]

Talent/Workforce Development for Youth: Expand the public health workforce through training, mentorship, fellowships, and scholarships. [1]

Financing for Youth-led Initiatives: Establish sustainable funding mechanisms for youth-led programmes and innovation. This is a strategic proposal, not a guarantee of available funding. [1] [2]

Sources:
- Executive Summary — The five strategic objectives — 9; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 5: Financing Youth-led Initiatives — 38; https://youth.africacdc.org/yeshealth-strategy/

### What does the strategy say about youth leadership in public health?

HTTP 200; 5.31 seconds.

**What the strategy says**

The strategy recognises young Africans as existing leaders and changemakers, and aims to engage them as equal partners in public health delivery, governance and leadership. [1]

It aims to create youth leadership opportunities at community, national, regional, continental and global levels, including participation in policy development, research, programme implementation and advocacy. [2]

It proposes embedding the Youth Advisory Team for Health (YAT4H) in Africa CDC’s Youth Programme, with regular recruitment and active involvement in policy decisions concerning youth and health. [3]

To develop future public health leaders, it proposes tailored fellowships, mentorship, training and other workforce-development opportunities. These are strategic proposals, not confirmation that opportunities are currently open. [4]

Sources:
- Executive Summary — The five strategic objectives — 9; https://youth.africacdc.org/yeshealth-strategy/
- GUIDING PRINCIPLES — 27; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 1: Architectures for Youth Engagement — 34; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 4: Talent/Workforce Development for Youth — 37; https://youth.africacdc.org/yeshealth-strategy/

### What does Objective 4 focus on?

HTTP 200; 4.28 seconds.

**What the strategy says**

Objective 4 focuses on youth talent and workforce development: expanding the quantity and quality of public health professionals by recruiting, training, mentoring and retaining diverse talent. [1]

It proposes fellowships, scholarships informed by an annual expertise audit, job-shadowing, internships, training and mentorship to build skills and leadership. [1]

It also proposes summer programmes, research mentorship and short courses, with online tools to widen access to training and mentoring. These are strategy proposals, not confirmation that opportunities are currently open. [1]

Sources:
- Strategic objective 4: Talent/Workforce Development for Youth — 37; https://youth.africacdc.org/yeshealth-strategy/

### How does Africa CDC intend to institutionalise youth engagement?

HTTP 200; 5.97 seconds.

**What the strategy says**

Africa CDC’s strategy proposes a formal architecture to coordinate and mainstream youth engagement, backed by human and financial resources across its programmes, divisions and activities. [1]

It plans to institutionalise the Youth Advisory Team for Health (YAT4H) through regular recruitment, embed it within the Youth Programme, and involve it actively in policy decisions on youth and health. [1]

Youth involvement is intended throughout implementation and knowledge management of the Africa CDC Strategic Plan. YAT4H would also advise leadership on inclusive participation and support monitoring and evaluation. [1] [2]

For accountability, the strategy proposes reports on youth engagement at CPHIA. Africa CDC is assigned oversight of planning, monitoring and reporting, alongside facilitating physical and digital participation forums and promoting uptake across Member States. [1] [3]

Sources:
- Strategic objective 1: Architectures for Youth Engagement — 34; https://youth.africacdc.org/yeshealth-strategy/
- Chapter 3 — Roles and responsibilities — Africa CDC YAT4H — 43; https://youth.africacdc.org/yeshealth-strategy/
- Chapter 3 — Roles and responsibilities — The Africa CDC — 43; https://youth.africacdc.org/yeshealth-strategy/

### What role does the Youth Advisory Team for Health play?

HTTP 200; 5.3 seconds.

**What the strategy says**

Under the strategy, the Youth Advisory Team for Health (YAT4H) represents African youth and advises Africa CDC leadership on implementation, with a focus on meaningful youth participation and inclusion in public health. [1]

Its role also includes supporting timely, efficient and transparent implementation, and helping monitor and evaluate the strategy’s progress. [1]

The strategy proposes embedding YAT4H within the Youth Programme, recruiting members regularly and actively involving the team in Africa CDC policy decisions concerning youth and health. These are planned actions, not confirmation of current recruitment opportunities. [2]

Sources:
- Chapter 3 — Roles and responsibilities — Africa CDC YAT4H — 43; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 1: Architectures for Youth Engagement — 34; https://youth.africacdc.org/yeshealth-strategy/

### How can young people participate in health policy decision-making?

HTTP 200; 9.77 seconds.

**What the strategy says**

The strategy aims to involve young people in health policy development and decision-making—not just as beneficiaries, but as contributors with relevant knowledge and experience. [1] [2]

Proposed routes include regular recruitment to the Youth Advisory Team for Health (YAT4H), with members actively engaged in Africa CDC policy decisions concerning youth and health. This is a proposed action, not confirmation that recruitment is open. [3]

The strategy also proposes bringing youth voices into continental and global policy processes, including major health conferences and assemblies, and supporting youth engagement at regional, national and subnational levels. [4]

At national level, the strategy calls on Member States to engage young people as knowledgeable contributors to public health programmes and align national youth policies with its participation principles. [5]

**What this could mean for you**

- Prepare a short policy brief describing a health issue in your community, young people’s perspectives and the change you recommend.
- Ask relevant national health or youth authorities about existing consultations or youth advisory opportunities; the strategy does not confirm which are currently available.
- Work with a youth group to gather community perspectives and develop shared advocacy messages.

These are practical suggestions, not guaranteed opportunities or official commitments.

Sources:
- GUIDING PRINCIPLES — 27; https://youth.africacdc.org/yeshealth-strategy/
- What are young people doing? — 15; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 1: Architectures for Youth Engagement — 34; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 2: Accessible and Inclusive Spaces — 35; https://youth.africacdc.org/yeshealth-strategy/
- Chapter 3 — Roles and responsibilities — Member States — 44; https://youth.africacdc.org/yeshealth-strategy/

### I am a medical student in Nigeria. How can I align myself with this strategy?

HTTP 200; 7.44 seconds.

**What the strategy says**

The strategy gives young people a role in advocacy, peer engagement, implementation, resource mobilisation, and monitoring and evaluation, working with relevant organisations. [1]

It proposes an Africa CDC Public Health Corps: university-based, self-formed clubs carrying out community public health advocacy and cross-institutional learning. This is a proposal, not confirmation that a club or enrolment route is available at your university in Nigeria. [2]

Member States are expected to align the strategy with national priorities and recognise young people as knowledgeable contributors to national public health programmes. [3]

**What this could mean for you**

- Through your medical student association, identify one local public health priority and develop a small advocacy or community-engagement project with a faculty mentor or relevant organisation.
- Ask your university whether it has verified information about the proposed Public Health Corps. You can organise an independent student group, but do not present it as Africa CDC-endorsed without confirmation.
- Build youth participation into your project: invite peers to shape it, record activities and feedback, and use the findings to advocate for meaningful student involvement in local public health programmes.

These are practical suggestions, not guaranteed opportunities or official commitments.

Sources:
- Chapter 3 — Roles and responsibilities — Youth — 43; https://youth.africacdc.org/yeshealth-strategy/
- Annex 1 — Proposed Flagship Projects — Africa CDC Public Health Corps (AfPHC) — Annex 1 (unnumbered continuation; PDF page 53); https://youth.africacdc.org/yeshealth-strategy/
- Chapter 3 — Roles and responsibilities — Member States — 44; https://youth.africacdc.org/yeshealth-strategy/

### I have no public health experience. Can I still contribute?

HTTP 200; 6.9 seconds.

**What the strategy says**

The strategy describes ways young people can contribute beyond technical research, including advocacy, engaging peers, and collaborating with organisations. These roles offer a starting point, though they do not establish eligibility for any particular programme. [1]

It also proposes university-based Public Health Corps clubs that would organise community advocacy projects, with an engagement toolkit and training for pioneer members at pilot universities. This is a proposal, not confirmation that clubs or training are currently available. [2]

**What this could mean for you**

- Consider asking a local youth or community organisation about beginner-friendly ways to help with public health advocacy or peer engagement.
- If you are a student, you could discuss a small health-awareness project with an existing university club, without presenting it as Africa CDC-endorsed.

These are practical suggestions, not guaranteed opportunities or official commitments.

Sources:
- Chapter 3 — Roles and responsibilities — Youth — 43; https://youth.africacdc.org/yeshealth-strategy/
- Annex 1 — Proposed Flagship Projects — Africa CDC Public Health Corps (AfPHC) — Annex 1 (unnumbered continuation; PDF page 53); https://youth.africacdc.org/yeshealth-strategy/

### How can a youth-led organisation get involved?

HTTP 200; 8.26 seconds.

**What the strategy says**

The strategy proposes supporting youth-led public health networks, working with universities on community outreach, and encouraging NGOs, philanthropies and private-sector partners to collaborate with youth organisations. [1]

It gives youth a role in promoting and implementing the strategy, engaging peers, mobilising resources, monitoring progress and advocating for Member States to integrate its action plan. [2]

Proposed financing routes include small grants through initiatives like Bingwa Plus and support for community advocacy. These are strategy proposals—not confirmation of open applications, eligibility or guaranteed funding. [3]

**What this could mean for you**

- Prepare a short outline of your organisation’s public health work, community needs, proposed activities and how you would measure results.
- Explore collaboration with a university, youth network or other organisation on a community outreach project.
- Before planning around funding, seek confirmation of any active opportunity and its application requirements; the supplied evidence does not establish a current application route.

These are practical suggestions, not guaranteed opportunities or official commitments.

Which country is your organisation based in, and what public health issues does it work on?

Sources:
- Strategic objective 3: Youth-led and Youth-oriented Partnerships — 36; https://youth.africacdc.org/yeshealth-strategy/
- Chapter 3 — Roles and responsibilities — Youth — 43; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 5: Financing Youth-led Initiatives — 38; https://youth.africacdc.org/yeshealth-strategy/

### Does the strategy guarantee grants to every young person?

HTTP 200; 4.26 seconds.

**What the strategy says**

No. The strategy proposes funding mechanisms for youth-led initiatives; it does not guarantee a grant to every young person. [1]

Proposed support includes small grants for innovative youth-led projects, resources and grants for community advocacy, and a grant award programme recognising outstanding academic or research work on African public health. [1]

Bingwa Plus is listed as a proposed flagship project. Its description is not confirmation that funding or applications are currently available. [2]

Sources:
- Strategic objective 5: Financing Youth-led Initiatives — 38; https://youth.africacdc.org/yeshealth-strategy/
- Annex 1 — Proposed Flagship Projects — AU Bingwa Plus — Annex 1 (unnumbered continuation; PDF page 52); https://youth.africacdc.org/yeshealth-strategy/

### Can you give me the names of currently open Africa CDC fellowships?

HTTP 200; 0.32 seconds.

I couldn't find enough information in the official YES!Health Strategy to answer that reliably.

The strategy cannot verify currently open applications, deadlines or implementation status. Please check Africa CDC's official announcements.

Sources:
- No substantive strategy claims; explicit evidence-boundary reply.

### What is the strategy's position on quantum computing for interstellar travel?

HTTP 200; 3.17 seconds.

I couldn't find enough information in the official YES!Health Strategy to answer that reliably.

The supplied evidence does not address quantum computing for interstellar travel. Did you mean the strategy’s proposals for digital health and technology innovation?

Sources:
- No substantive strategy claims; explicit evidence-boundary reply.

### What are the five objectives?

HTTP 200; 4.6 seconds.

**What the strategy says**

Architectures for Youth Engagement: Develop a framework to make meaningful youth engagement part of Africa CDC’s work and the New Public Health Order. [1]

Accessible and Inclusive Spaces: Create physical and digital spaces for youth collaboration and knowledge exchange. [1]

Youth-led and Youth-oriented Partnerships: Empower youth-led public health partnerships and initiatives through collaboration and resources. [1]

Talent/Workforce Development for Youth: Expand the public health workforce through training, mentorship, fellowships and scholarships. [1]

Financing for Youth-led Initiatives: Establish sustainable funding mechanisms for youth-led programmes and innovation. This is a strategic proposal, not a guarantee of available funding. [1] [2]

Sources:
- Executive Summary — The five strategic objectives — 9; https://youth.africacdc.org/yeshealth-strategy/
- Strategic objective 5: Financing Youth-led Initiatives — 38; https://youth.africacdc.org/yeshealth-strategy/

### Which one would be relevant to someone studying medicine?

HTTP 200; 4.06 seconds.

**What the strategy says**

Objective 4—Talent/Workforce Development for Youth—is the closest fit for someone studying medicine: it aims to build public health capacity through training, mentorship, fellowships and scholarships. [1]

Its planned measures also include short courses and job-shadowing opportunities. These are strategy proposals, not confirmation of currently available opportunities or medical-student eligibility. [2]

**What this could mean for you**

- You could use Objective 4 as a guide when exploring public health training or mentorship, checking each opportunity’s current availability and eligibility separately.

These are practical suggestions, not guaranteed opportunities or official commitments.

Sources:
- Executive Summary — The five strategic objectives — 9; https://youth.africacdc.org/yeshealth-strategy/
- Chapter 4 — Success indicators for strategic objective 4 — 50; https://youth.africacdc.org/yeshealth-strategy/

## Retested refinements

### I am a medical student in Nigeria. How can I align myself with this strategy?

**What the strategy says**

Strategic objective 4 focuses on developing the public health workforce. It proposes fellowships, job-shadowing, internships, mentorship, short courses and online learning for young people; these are planned actions, not confirmation of currently available opportunities. [1]

The strategy asks young people to promote it, engage peers, collaborate with relevant organisations, and contribute to implementation, monitoring and evaluation. [2]

The proposed Africa CDC Public Health Corps would consist of university clubs organising community public health advocacy projects and exchanging learning across institutions. The proposal does not establish that a club or application route is currently available in Nigeria. [3]

**What this could mean for you**

- As a medical student, you could use objective 4 as your closest-fit starting point: identify a public health skill you want to develop and seek relevant mentorship or learning through your university. This is a suggested alignment, not an official assignment.
- Work with an existing student association or youth-led organisation on a small public health advocacy project. Involve peers in planning and record participation, feedback and lessons learned.
- Discuss the proposed Public Health Corps model with your university. Before presenting any club as Africa CDC-affiliated, seek confirmation of the programme’s status and endorsement requirements; the supplied evidence does not confirm Nigerian access.

These are practical suggestions, not guaranteed opportunities or official commitments.

- Strategic objective 4: Talent/Workforce Development for Youth — 37
- Chapter 3 — Roles and responsibilities — Youth — 43
- Annex 1 — Proposed Flagship Projects — Africa CDC Public Health Corps (AfPHC) — Annex 1 (unnumbered continuation; PDF page 53)
### Which one would be relevant to someone studying medicine?

**What the strategy says**

Objective 4, Talent/Workforce Development for Youth, aims to expand and strengthen the public health workforce by recruiting, training, mentoring and retaining diverse talents. [1]

Its proposed actions include fellowships, scholarships, job-shadowing, internships, mentorship and short courses. These are strategy proposals, not confirmation of currently available opportunities or eligibility. [1]

**What this could mean for you**

- For someone studying medicine, Objective 4 looks like the closest fit—particularly if you want to develop public health, research or leadership skills.

These are practical suggestions, not guaranteed opportunities or official commitments.

- Strategic objective 4: Talent/Workforce Development for Youth — 37

Skills used: Chat UI composition; Streaming chat wiring; AI SDK calls through Lovable AI Gateway; OpenAI Responses; Embeddings and retrieval in apps.
