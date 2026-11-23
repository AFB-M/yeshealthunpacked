# My Pathway — implementation and real evaluation

## Delivered

- Existing /pathway is now a four-stage optional discovery journey: location and roles, interests, experience and aspirations, contribution preferences. All requested roles/interests/contribution options are included; location includes African countries, diaspora and outside Africa. Every input is optional; users can generate immediately.
- Live generated results include a dynamic title, explanation, 1–3 ranked objective alignments, cited strategy directions, realistic contributions, 2–4 development areas, 3–5 sequenced actions and a memorable starting point. Personalized alignment is explicitly an interpretation; actions are suggestions, not official assignments.
- Edit, regenerate, back-to-profile, start-again, clear, loading progress, explicit Stop, recoverable errors, and session restoration are implemented. No account, name, contact details, database profile or new database table.

## Architecture and grounding

- Browser submits validated profile to same-origin /api/pathway. Existing persisted access checks and anonymous rate limiter apply. Contact details are redacted from written inputs before retrieval/generation.
- The existing query embedding and hybrid verified-source retrieval are reused; objective completeness expansion uses the already-existing helper. Existing document vectors and search configuration are unchanged.
- Shared Responses provider now accepts a structured output schema; existing chat wrapper uses its original schema, preserving Guide behavior, model, 2,400-token budget, low reasoning, no automatic retries and cancellation. New pathway uses the same provider/default model.
- Generation streams upstream and emits browser progress before releasing a validated complete result. Each objective direction must have existing evidence identifiers whose objective number matches. Names and printed references are constructed from existing objective data and stored passages, never invented by generation. Generated URLs/page references are rejected.
- Existing Take Action dataset was inspected: every listing is an unverified sample. No matching verified resources are promoted; the result explains this and links to the unchanged directory. This is deliberate rather than inventing opportunities.
- Profiles/results persist only in sessionStorage for the current browser tab session; no database persistence. Reset clears both, including any legacy saved sample profile. Restored and streamed result shapes are validated before display.

## Actual testing

- Six requested profiles were submitted through the real endpoint: all six HTTP 200 with complete validated pathways. All six titles differ. Every objective citation section/printed label/number matches the original reviewed document manifest.
- Every result had 1–2 objective alignments, three or four development areas (within the permitted 2–4), four practical sequenced steps (within 3–5), and zero invented/promoted resources. See exact recordings below.
- Browser input-to-generation used Kenya, developer, digital health/AI/innovation, experience and aspiration. Editing the aspiration toward low-bandwidth youth education regenerated a different title and emphasis. Minimal Student-only input also generated a real pathway.
- Session reload restored the result; editing preserved country, role, experience and selected interests; reset removed profile/result; error simulation retained input; Stop cancelled work and returned to input; no runtime browser errors.
- Desktop and 550×577 mobile screenshots were inspected for form controls, objective citations, result hierarchy, actions, starting point, loading and error. No horizontal overflow observed.
- Navigation to original objective page and the existing AI Guide worked; Guide still produced a real cited Objective 2 answer (printed page 35). Returning from the Guide restored Pathway.
- Cross-origin request returned 403; invalid profile returned 400 without AI generation. Shared access-pause and rate-limit behavior is covered by existing safety tests.
- 73 application tests and 12 ingestion/retrieval regression tests passed (85 total); scoped lint passed; preview compilation clean.
- Two initial browser test failures were test-readiness assumptions, not completed feature checks: network-idle navigation timed out and reload was asserted before session restoration. Switching to visible page readiness allowed the full flow to finish. No provider retries were introduced.

## Remaining limits

- Evidence supports strategy proposals, not live openings, country-specific eligibility, guaranteed funding or admission. The current directory has no verified matching opportunity to recommend.
- Six profiles demonstrate meaningful differentiation but do not establish statistical reliability; model language/rankings may vary. Citation validation checks source identity and objective matching, not formal semantic entailment.
- Minimal Student was tested end-to-end; completely empty input is accepted by contract tests but was not separately generated in the live browser evaluation. Diaspora/outside-Africa options were implemented but not each tested with live generation.
- New tabs/new devices do not share the pathway; session retention depends on browser storage availability. The original About copy was not changed and still contains older statements about sample pathway matching/browser storage; updating unrelated routes was outside this request.
- Saving code does not publish it; publish to deploy the feature to the live website.

## Recorded profile outputs

### Connect Community Health Questions with Digital Research

Profile: {"country": "Nigeria", "roles": ["Medical or healthcare student"], "interests": ["Research", "Digital health", "Artificial intelligence", "Community health"], "experience": "Student with some research and technology project exposure.", "aspirations": "", "contributions": []}
HTTP 200; 18.73 seconds.

As a medical or healthcare student in Nigeria with some research and technology project exposure, you could explore how digital tools make community-health information easier to understand. This independent pathway combines your research, AI and community-health interests through a small non-clinical project—not a diagnostic tool or an official Africa CDC opportunity.

**Objective alignments**

- Objective 4: Talent and Workforce Development. Your student stage and initial project exposure make developing research judgement and evaluating digital tools a useful next step before attempting health-facing AI.
  Strategy direction: Support young and early-career researchers through short courses and abstract mentorship, and expand access to training through online tools.
  Reference: Strategic objective 4: Talent/Workforce Development for Youth — 37
- Objective 2: Accessible and Inclusive Spaces. Your digital-health and community-health interests intersect in making reliable information more accessible to young people.
  Strategy direction: Establish digital platforms and communication channels for youth to access and exchange knowledge and resources.
  Reference: Strategic objective 2: Accessible and Inclusive Spaces — 35

**Potential contributions**

- Prepare a short evidence brief on one barrier to young people accessing community-health information in a Nigerian context you choose.
- Draw on your technology project exposure to sketch a searchable, non-clinical information interface using public materials.
- Compare a small set of AI-generated summaries with their source texts, documenting omissions and unsupported claims rather than publishing unchecked advice.

**Development**

- Focused evidence appraisal: Helps turn your research exposure into a clear question, transparent source selection and appropriately limited conclusions.
- AI evaluation and privacy: Supports testing factual fidelity and bias without uploading personal health information.
- Accessible health communication: Helps you consider language, readability and connectivity rather than assuming a digital interface works equally well for everyone.

**Next steps**

1. Choose one community-health information topic and audience in Nigeria. Write a one-paragraph question about information access—not diagnosis—and list what your project will exclude.
2. Review three to five publicly available authoritative materials on that topic. Produce a source table recording key messages, dates, intended audiences and gaps.
3. Create a paper or clickable interface mock-up using those materials. If testing AI summaries, keep them offline from users and produce a source-by-source error checklist.
4. Ask a willing peer to try finding information in the mock-up without sharing health details. Record usability issues, revise the design and assemble a one-page project brief with limitations.

**Starting point**
Start with Objective 4: turn your research and technology exposure into one careful evidence-to-interface project. First, write a single community-health information question.

### Build a Useful Digital Health Prototype—Without Clinical Risk

Profile: {"country": "Kenya", "roles": ["Technology professional/developer"], "interests": ["Artificial intelligence", "Health innovation", "Digital health"], "experience": "Software development, no formal public health experience.", "aspirations": "", "contributions": []}
HTTP 200; 20.83 seconds.

Your software development experience and interests in AI and digital health offer a practical entry into youth health engagement. With no formal public health experience, start with a non-clinical knowledge-sharing prototype while learning the health context. This is an independent suggested pathway, not an Africa CDC appointment or programme.

**Objective alignments**

- Objective 2: Accessible and Inclusive Spaces. Your strongest immediate fit is applying software development to make health knowledge easier for young people to find and exchange, rather than attempting diagnosis or treatment tools.
  Strategy direction: Establish sustainable digital platforms and communication channels for young people to access and exchange knowledge and resources.
  Reference: Strategic objective 2: Accessible and Inclusive Spaces — 35
- Objective 4: Talent and Workforce Development. Learning public health fundamentals alongside a small build would help you connect technical decisions to health needs without assuming clinical expertise.
  Strategy direction: Use online tools and audiovisual learning to improve youth access to training and mentorship.
  Reference: Strategic objective 4: Talent/Workforce Development for Youth — 37

**Potential contributions**

- Prototype a searchable collection of checked public health learning materials relevant to young people in Kenya.
- Explore AI-assisted topic tagging against a simple keyword baseline, keeping source text visible and avoiding generated medical advice.
- Document usability problems and technical limitations so others can assess and improve the prototype.

**Development**

- Public health foundations: Learn how prevention, health systems and equity shape whether a digital feature addresses a meaningful need.
- Responsible AI and information quality: Practise checking source reliability, tagging errors and unsupported outputs before using AI in a health context.
- Accessible, privacy-preserving design: Explore low-bandwidth interfaces and testing methods that need no identifiable health information.

**Next steps**

1. Write a one-page brief for one task: helping a young person locate a public health learning resource. Define the audience, scope and exclusions—no diagnosis, personalised advice or health-data collection.
2. Read introductory public health material and assemble ten checked, publicly available learning items. Produce a source inventory recording publisher, date and topic.
3. Build a small search-and-filter demo using that inventory. Add optional AI tagging only for comparison; produce a working prototype with source links and a short limitations note.
4. Test five fictional search tasks for relevance, source traceability and mobile usability. Record failures in a test report, then revise the weakest feature.

**Starting point**
Objective 2: turn your coding experience into clearer access to health knowledge. Start with a one-page brief for a source-backed learning-resource finder—not a medical adviser.

### Turn Community Volunteering into Clear Health Education

Profile: {"country": "Ghana", "roles": ["Community volunteer"], "interests": ["Community health", "Health advocacy", "Health education"], "experience": "Volunteer with limited formal public health training.", "aspirations": "", "contributions": []}
HTTP 200; 17.49 seconds.

Your community volunteering and interests in health education and advocacy point toward a small, practical outreach contribution in Ghana. With limited formal public health training, a useful starting role is sharing checked information and improving its clarity—not providing clinical advice. This is an independent suggested pathway, not an Africa CDC assignment.

**Objective alignments**

- Objective 3: Youth-led and Youth-oriented Partnerships. Your volunteer background fits contributing to community outreach alongside an existing youth or community group, if one welcomes your help.
  Strategy direction: Encourage multisectoral actors to partner with youth organisations and networks to run public health projects.
  Reference: Strategic objective 3: Youth-led and Youth-oriented Partnerships — 36
- Objective 4: Talent and Workforce Development. Learning alongside a modest outreach task would help you strengthen your public health understanding without assuming prior professional training.
  Strategy direction: Use online tools and audiovisual learning materials to improve youth access to mentorship and training.
  Reference: Strategic objective 4: Talent/Workforce Development for Youth — 37

**Potential contributions**

- Help share existing, checked health education materials on one community health topic you choose.
- Identify confusing wording in awareness materials and suggest plain-language improvements for review.
- Support a small discussion by recording general information questions, without names or personal health histories.

**Development**

- Public health foundations: Understanding prevention, health promotion and service access can give your volunteering a clearer purpose.
- Source checking and communication: Checking authorship, dates and intended audiences helps you share accurate, understandable messages.
- Volunteer boundaries and privacy: Recognising when a question needs a qualified professional keeps education separate from individual medical advice.

**Next steps**

1. Choose one community health topic and audience in Ghana. Write a three-sentence brief stating who you want to reach, what they should understand and your non-clinical volunteer role.
2. Find an existing health education material from an identifiable public health authority. Record its publisher, date, intended audience and three key messages; leave out claims you cannot verify.
3. Check whether a local community or youth group exists and welcomes volunteer education support. If so, share your brief and request review of the material and a clearly bounded task.
4. If welcomed, use the reviewed material in a small awareness activity. Produce a short reflection noting what was shared, confusing wording and general questions—without identifiable health information.

**Starting point**
Start with objective 3: bring clear, checked health education to community outreach. Your first move is a three-sentence brief for one topic and one audience.

### Turn an Equity Question into a Policy Brief

Profile: {"country": "", "roles": ["Student"], "interests": ["Epidemiology", "Health policy", "Research", "Health equity and inclusion"], "experience": "Public health student.", "aspirations": "", "contributions": []}
HTTP 200; 16.65 seconds.

Your public health studies and interests in epidemiology, research, policy and inclusion fit a small evidence-to-policy project. With no specific project experience or career goal stated, a focused desk-based brief offers an exploratory way to connect these interests without needing institutional access. This is an independent suggested pathway, not an Africa CDC placement.

**Objective alignments**

- Objective 4: Talent and Workforce Development. Developing an evidence question and interpreting epidemiological findings would connect your public health studies with your research interests.
  Strategy direction: Support young and early-career researchers through thematic learning, abstract mentorship and short courses, and broaden access to training through online tools.
  Reference: Strategic objective 4: Talent/Workforce Development for Youth — 37
- Objective 2: Accessible and Inclusive Spaces. Your interests in health policy and inclusion could translate into explaining whose perspectives and needs are missing from published evidence and policy discussions.
  Strategy direction: Facilitate accessible physical and digital spaces for youth knowledge exchange and integrate youth voices and knowledge into policy processes.
  Reference: Strategic objective 2: Accessible and Inclusive Spaces — 35

**Potential contributions**

- Draft a student evidence brief on one health-access inequality, distinguishing documented findings from unanswered questions.
- Create a simple table comparing how published studies define populations, measure inequalities and acknowledge limitations.
- Prepare a plain-language discussion summary explaining the evidence and possible policy implications without overstating causality.

**Development**

- Epidemiological interpretation: Practising comparison of rates, denominators and study designs will help you avoid misleading conclusions.
- Equity-focused evidence appraisal: Examining who is included or excluded will connect your research interests with meaningful inclusion.
- Policy writing: Separating findings, uncertainties and policy options makes a short brief useful beyond coursework.

**Next steps**

1. Choose one health-access issue from your studies and one population of interest. Write a single question specifying the inequality you want to understand.
2. Find three publicly accessible studies or reports addressing that question. Produce an evidence table recording population, methods, main findings and limitations; use only published aggregate information.
3. Write a one-page brief with the question, two supported findings, one evidence gap and one policy option to explore. Explain how that option follows from the findings.
4. Ask a willing classmate to mark unclear claims and missing perspectives. Revise the brief and keep a short change log showing what their feedback improved.

**Starting point**
Start with Objective 4: turn your research interest into an equity-focused evidence brief. Today, write one clear question about a health-access inequality.

### Turn Youth Leadership into a Shared Advocacy Project

Profile: {"country": "", "roles": ["Youth leader/organization leader"], "interests": ["Leadership", "Partnerships and collaboration", "Health advocacy"], "experience": "Lead a youth organization.", "aspirations": "", "contributions": ["Programme implementation"]}
HTTP 200; 18.87 seconds.

Leading a youth organization gives you a practical starting point for your interests in leadership, collaboration and health advocacy. Your stated contribution—programme implementation—fits a small, jointly designed advocacy project. This is an independent pathway interpretation, not an Africa CDC appointment or invitation.

**Objective alignments**

- Objective 3: Youth-led and Youth-oriented Partnerships. This is your strongest fit: you could help your organization define a manageable project and explore complementary contributions from another group.
  Strategy direction: Encourage multisectoral actors to partner with youth organizations and networks to run public health projects.
  Reference: Strategic objective 3: Youth-led and Youth-oriented Partnerships — 36
- Objective 2: Accessible and Inclusive Spaces. Your advocacy and leadership interests could support spaces where members exchange knowledge and shape the organization's health activities.
  Strategy direction: Facilitate inclusive physical and digital spaces for youth engagement, knowledge exchange and collaboration.
  Reference: Strategic objective 2: Accessible and Inclusive Spaces — 35

**Potential contributions**

- Coordinate a small advocacy pilot with agreed tasks, deadlines and a delivery checklist.
- Draft a collaboration brief explaining your organization's proposed role and the support it would seek.
- Facilitate a member discussion so the project's topic and format reflect youth priorities rather than leadership preferences alone.

**Development**

- Partnership scoping: Practise defining shared aims, responsibilities and limits before committing your organization to joint delivery.
- Evidence-informed advocacy: Learn to distinguish verified health information from persuasive messaging, keeping advocacy accurate and non-clinical.
- Inclusive implementation and review: Build simple ways for members to influence decisions and assess whether activities were useful.

**Next steps**

1. Write a one-page project brief: one health advocacy topic, intended audience, proposed activity and what your organization can realistically contribute. Mark unknown capacity explicitly.
2. Invite willing members to review the brief in a short discussion or written exchange. Produce a revised version with their priorities and accessibility needs, without collecting personal health information.
3. Check whether a relevant local or online organization exists and welcomes collaboration. If so, send the brief with one specific request, such as reviewing awareness materials; record any agreed responsibilities.
4. Run a modest discussion or awareness activity using existing, checked public health materials. Produce a delivery log and a short review of non-identifying feedback to decide what to improve.

**Starting point**
Start with objective 3: turn your youth leadership into a practical collaboration brief—one topic, one activity and one clearly defined contribution.

### Start Small: Explore Youth Participation

Profile: {"country": "", "roles": ["Student"], "interests": [], "experience": "", "aspirations": "", "contributions": []}
HTTP 200; 14.35 seconds.

With only your Student role supplied, a useful starting point is exploring how young people can contribute to public health knowledge-sharing—without assuming your subject, experience or career plans. This independent pathway suggests a small learning-and-explanation project, rather than a professional or clinical role.

**Objective alignments**

- Objective 2: Accessible and Inclusive Spaces. Knowledge-sharing offers you a low-pressure way to explore public health participation before choosing a specialism or longer-term commitment.
  Strategy direction: Facilitate accessible physical and digital spaces for meaningful youth engagement and collaboration, including channels for exchanging knowledge and resources.
  Reference: Strategic objective 2: Accessible and Inclusive Spaces — 35

**Potential contributions**

- Create a short, plain-language student summary of what meaningful youth participation could look like under Objective 2.
- Offer a learner’s perspective by identifying unclear terms and turning them into questions for further exploration.

**Development**

- Strategy literacy: Distinguishing an official provision from your own proposed activity helps keep your summary accurate.
- Accessible communication: Practising clear wording helps make public health participation understandable to peers from different subjects.
- Reflective learning: Recording which questions interest you can help you choose a direction without prematurely committing to a specialism.

**Next steps**

1. Read the supplied Objective 2 passage and make a two-column note: what the strategy proposes, and what you want to understand better. Finish with three questions.
2. Choose one question and draft a 150-word explanation using only the supplied strategy passages. Label your own suggestions separately from official provisions.
3. If a peer is willing, ask them to read the draft and identify one unclear phrase and one unanswered question. Otherwise, review it yourself for jargon. Produce a revised version without asking for personal health information.
4. Write a short reflection naming the aspect you most want to explore next—such as clear communication or youth participation—and one concrete output you could make next.

**Starting point**
Objective 2: make participation easier to understand. Start with a two-column reading note, then turn it into a clear student-facing summary.

## Regeneration check

Original: Code a Clearer Path to Public Health Learning
Changed aspiration: Low-Bandwidth Learning, Youth-Led by Design
Minimal Student: Start Small: A Student Voice in Health

Skills used: OpenAI Responses; AI SDK gateway structured-output and streaming guidance.
