# YES!Health strategy ingestion and retrieval report

## Executed status

- Primary document: the attached `EN_YES-Health.pdf`; no replacement PDF was downloaded.
- 54 physical PDF pages extracted locally. The structured parser processed pages 1–50; local PDF text extraction recovered all pages, including Annex 1 on pages 51–53 and the back cover on page 54.
- One official Africa CDC source registered and marked verified after successful ingestion; stored PDF is private, 38,058,573 bytes.
- 75 independently retrievable knowledge chunks stored; 75 valid, nonzero, finite 3,072-dimensional embeddings; 0 failed embeddings and 0 failed insertion batches.
- Model preserved: `google/gemini-embedding-2`.
- Five objective records populated: printed pages 34, 35, 36, 37 and 38, with official intent and actions.
- Rerun executed: 0 new embeddings, 75 reused passages, still one source and five objectives; no duplicates.
- The existing application retrieval function was called for all ten original questions, topK=5, without objective filters. It embeds each actual question and reads the live stored passages through public verified-content access.
- Follow-up diagnostic: institutionalisation question also tested at topK=20 and with existing objective=1 filter.
- AI Guide remains demo-only; no live answer generation added and no redesign.
- Existing 37 application tests and 7 ingestion tests passed; app checks reported no errors.

## Verified source metadata

- Title: Youth Engagement and Participation in Global Health Strategy 2025–2028.
- Organisation: Africa CDC; category: official Africa CDC; document type: strategy PDF; version: English 2025–2028.
- Official reference page: https://youth.africacdc.org/yeshealth-strategy/ (HTTP 200, links to EN_YES-Health.pdf). A different candidate Africa CDC download URL returned 403 and was not used.
- Publication date remains blank: the PDF does not explicitly state one. The PDF creation date (7 May 2025) and the linked file’s October 2025 directory were not misrepresented as publication dates.
- Attached PDF SHA-256: `18028951ad3e31bfbfd4c68f8d0bec38dce6487ac9ee4adcc26804154420bd11`.

## Page references and extraction QA

- Physical page numbers are tracked separately from printed labels. Where visible, printed numbers equal physical pages; front matter is unnumbered.
- Annex 1 starts on printed page 51. Its continuation pages 52–53 have no visible printed numbers: citations explicitly say “unnumbered continuation; PDF page 52/53”. No printed 52/53 labels were invented.
- Photo/separator/back-cover pages were extracted but not turned into semantic chunks: physical pages 5, 10, 23, 24, 32, 39, 40, 45, 46 and 54. Page 2 contains publisher contact/credit material and is kept in extraction records rather than search chunks.
- Structured text and local raw/layout extraction were compared. Objective pages 34–38, indicator tables on 49–50 and all annex tables on 51–53 were visually checked. These tables were retained as coherent objective/indicator/project rows.
- Raw extraction joined words on annex page 52; spacing was repaired against the visible PDF and layout extraction. Split sentences across pages 15–16 and 20–21 were joined with both references retained.
- Source inconsistencies remain visible rather than silently corrected: foreword page 6 says 2025–2029 although cover/summary say 2025–2028; page 25 says “three years from 2025–2028”; page 18 has an inconsistent age-range phrase; page 42 contains “young youth”; page 47 visibly contains “strategy’sic plan’s” and “planstrategy”. These are source typos, not invented text.
- No missing prose was invented. Some secondary footnote URLs are malformed in the original; they remain reference text, not independently verified sources.

## Retrieval quality summary

Semantic retrieval is genuinely operating but not yet uniformly reliable for grounded answers. Primary topic evidence is strong for spaces, workforce, financing, YAT4H, M&E and innovation; partnership evidence ranks second. Broad context and cover/contents passages sometimes outrank specific actions. Institutionalisation is the clearest weakness (page 34 at rank 12). Policy/decision-making evidence is partial. Similarity is not confidence or factual accuracy. No arbitrary threshold, model change, keyword replacement, reranking or live answer step was introduced in this phase.

For a later authorised RAG phase, consider excluding low-information front matter from answer context, semantic reranking/diversification, and explicit objective/context expansion. Every proposed programme remains a strategy proposal, not a verified open opportunity.

## Actual results — all five passages for each original question

### 1. What are the five strategic objectives of YES!Health?

**Assessment:** Useful but not perfectly ranked. The complete five-objective overview on printed page 9 is rank 2; rank 1 is guiding principles rather than the requested list. The overview passage contains all five objectives.

#### Rank 1 — GUIDING PRINCIPLES

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 27  
**Similarity:** 0.767205

```text
GUIDING PRINCIPLES

The YES! Health Strategy is guided by the following guiding principles which aim to foster a collaborative environment that empowers youth, centres innovation, and promotes inclusion to create lasting positive change:

Youth engagement: At its heart, this strategy will involve young people in decision-making processes and initiatives that affect their health and well-being. It will create opportunities for young people to participate in health-related policy development, research, knowledge development, programme implementation, and advocacy and awareness-raising campaigns.

Youth leadership: The strategy will create opportunities for youth leadership at all levels in the health sector. It will empower young people to take an active role in promoting health and well-being in their communities, at national, regional, continental, and global levels.

Multi-sectoral approach: Recognising that health is influenced by various social, economic, and environmental factors, the strategy aims to engage a diverse group of stakeholders, including from education, environment, finance, civil society, agriculture, and the private sector. The strategy will also seek integration across programmes and initiatives contributing to peace, security, stability, economic development, and sustainable development.

Collaboration: The strategy will utilise collaboration in addressing health issues faced by youth and their communities. It will promote collaboration and exchange both amongst youth and intergenerationally. It will also focus on interdisciplinary and multisectoral collaboration with people from diverse backgrounds, including but not limited to people working in creative disciplines, public servants, policymakers, public finance professionals, behavioural change specialists.
```

#### Rank 2 — Executive Summary — The five strategic objectives

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 9  
**Similarity:** 0.764287

```text
Executive Summary — The five strategic objectives

The strategic objectives are:

### Architectures for Youth Engagement:
Develop a framework for mainstreaming meaningful youth engagement in Africa CDC’s work and the New Public Health Order.

### Accessible and Inclusive Spaces:
Create accessible spaces (physical and digital) for active youth collaboration and knowledge exchange.

### Youth-led and Youth-oriented Partnerships:
Empower youth-led partnerships and initiatives in public health through collaboration and resource provision.

### Talent/Workforce Development for Youth:
Expand the public health workforce by developing capacity through training, mentorship, fellowships, and scholarships.

### Financing for Youth-led Initiatives:
Establish sustainable funding mechanisms for youth-led programmes and innovation.

The Africa CDC Youth Engagement and Participation in Global Health Strategy is the first of its kind, aiming to mainstream African youth at all levels of Africa’s health service delivery, governance, and leadership. It recognises young Africans as existing leaders and changemakers who are already shaping the health of their communities.

The Africa CDC calls on member states, partners, and youth to join us as we work together towards an Africa where young people are engaged as equal partners and co-architects in building a safer, healthier, and prosperous continent for all.
```

#### Rank 3 — Chapter 1: About the strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 25  
**Similarity:** 0.742952

```text
Chapter 1: About the strategy

The Africa CDC Youth Division will implement the Strategy for Youth Engagement and Participation in Global Health (YES! Health) for three years from 2025-2028.
```

#### Rank 4 — Strategic objective 1: Architectures for Youth Engagement

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 34  
**Similarity:** 0.730453

```text
Strategic objective 1: Architectures for Youth Engagement

Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

## ACTIONS:

1. Implement a comprehensive strategy to mobilise, meaningfully engage and empower young people.

2. Commit human and financial resources to deliver and mainstream youth engagement across the Africa CDC programmes/divisions/activities.

3. Deliver reports on the state of youth engagement in public/global health in Africa at CPHIA.

4. Institutionalise the YAT4H through regular recruitment of the advisory team’s members and active engagement in policy decisions pertaining to youth and health at the Africa CDC. Embed the YAT4H in the architecture of the Youth Programme.

5. Prioritise the active involvement of youth at all stages of implementation and knowledge management on the Africa CDC Strategic Plan.
```

#### Rank 5 — Executive Summary

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 8  
**Similarity:** 0.723477

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

### 2. What structures does Africa CDC propose to institutionalise youth engagement?

**Assessment:** Weak unfiltered top-five retrieval: all returned passages are contextual, and the exact institutionalisation actions on printed page 34 are missing. A follow-up top-20 search places page 34 at rank 12. The existing objective=1 filter recovers page 34 at rank 1; this is a diagnostic, not a silent replacement for the original test.

#### Rank 1 — AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 19  
**Similarity:** 0.835153

```text
AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

*The Africa CDC, a continental autonomous health agency of the AU, was officially inaugurated in January 2017. Its primary mandate is to foster Member States’ public health innovations and initiatives, enhancing national health institutions’ capacity to effectively combat disease threats and pandemics alongside the myriad challenges these crises entail.*

Africa CDC Youth Engagement Strategy Consultation Workshop. February 2024 - Addis Ababa, Ethiopia

The Africa CDC works to realise the vision of a New Public Health Order for Africa (NPHO), a public health policy framework fortifying the continent’s preparedness for future health emergencies. The NPHO advocates for a unified continental strategy underpinned by five foundational pillars to redress prevailing global health disparities.
```

#### Rank 2 — Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 22  
**Similarity:** 0.829850

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

#### Rank 3 — A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 18  
**Similarity:** 0.825298

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

#### Rank 4 — What are young people doing?

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 15  
**Similarity:** 0.821395

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

#### Rank 5 — Executive Summary — The five strategic objectives

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 9  
**Similarity:** 0.817442

```text
Executive Summary — The five strategic objectives

The strategic objectives are:

### Architectures for Youth Engagement:
Develop a framework for mainstreaming meaningful youth engagement in Africa CDC’s work and the New Public Health Order.

### Accessible and Inclusive Spaces:
Create accessible spaces (physical and digital) for active youth collaboration and knowledge exchange.

### Youth-led and Youth-oriented Partnerships:
Empower youth-led partnerships and initiatives in public health through collaboration and resource provision.

### Talent/Workforce Development for Youth:
Expand the public health workforce by developing capacity through training, mentorship, fellowships, and scholarships.

### Financing for Youth-led Initiatives:
Establish sustainable funding mechanisms for youth-led programmes and innovation.

The Africa CDC Youth Engagement and Participation in Global Health Strategy is the first of its kind, aiming to mainstream African youth at all levels of Africa’s health service delivery, governance, and leadership. It recognises young Africans as existing leaders and changemakers who are already shaping the health of their communities.

The Africa CDC calls on member states, partners, and youth to join us as we work together towards an Africa where young people are engaged as equal partners and co-architects in building a safer, healthier, and prosperous continent for all.
```

### 3. What does the strategy propose regarding accessible spaces for young people?

**Assessment:** Strong primary hit: page 35 is rank 1 and includes physical/digital spaces, events, timely platforms, summits, local strategies, and recognition. Contents and cover appear in the remaining hits, which are low-value context.

#### Rank 1 — Strategic objective 2: Accessible and Inclusive Spaces

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 35  
**Similarity:** 0.724888

```text
Strategic objective 2: Accessible and Inclusive Spaces

Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration.

## ACTIONS:

1. Convene virtual, hybrid and in-person events, such as Youth Voices (see annex 1), for youth in public health on the continent to share and exchange knowledge and cross fertilisation of new ideas.

2. Establish sustainable, timely digital platforms and communication channels for young people to access and exchange knowledge and resources, especially during public health emergencies and threats.

3. Integrate African youth voices and knowledge into continental and global spaces and policy processes by platforming youth at major continental and global summits and assemblies such as the CPHIA, United Nations General Assembly (UNGA) and the World Health Assembly (WHA).

4. Support the development of regional, national, and subnational youth engagement strategies and the involvement of youth in health programmes and initiatives.

5. Recognise and showcase outstanding young health professionals and advocates at YPC/CPHIA etc. through awards and certifications.
```

#### Rank 2 — Contents

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 3)  
**Similarity:** 0.718740

```text
Contents

06 Foreword
07 Acknowledgements
08 Executive Summary
11 Background and context
11 The role of youth in public health in Africa
19 Africa CDC’s Strategic Plan (2023-2027) and the New Public Health Order for Africa
25 Chapter 1: About the strategy
25 Objective of the strategy
26 Value proposition
27 Guiding principles
29 Institutional mandate
33 Chapter 2: Strategic objectives
34 Strategic objective 1: Architectures for Youth Engagement
35 Strategic objective 2: Accessible and Inclusive Spaces
36 Strategic objective 3: Youth-led Oriented Partnerships
37 Strategic objective 4: Talent/Workforce Development
38 Strategic objective 5: Financing Youth-led Initiatives
41 Chapter 3: Enabling environment
41 Drivers and enablers
43 Roles and responsibilities
47 Chapter 4: Monitoring and evaluation
49 What does success look like?
51 Annex 1: Proposed Flagship Projects
```

#### Rank 3 — Executive Summary — The five strategic objectives

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 9  
**Similarity:** 0.711542

```text
Executive Summary — The five strategic objectives

The strategic objectives are:

### Architectures for Youth Engagement:
Develop a framework for mainstreaming meaningful youth engagement in Africa CDC’s work and the New Public Health Order.

### Accessible and Inclusive Spaces:
Create accessible spaces (physical and digital) for active youth collaboration and knowledge exchange.

### Youth-led and Youth-oriented Partnerships:
Empower youth-led partnerships and initiatives in public health through collaboration and resource provision.

### Talent/Workforce Development for Youth:
Expand the public health workforce by developing capacity through training, mentorship, fellowships, and scholarships.

### Financing for Youth-led Initiatives:
Establish sustainable funding mechanisms for youth-led programmes and innovation.

The Africa CDC Youth Engagement and Participation in Global Health Strategy is the first of its kind, aiming to mainstream African youth at all levels of Africa’s health service delivery, governance, and leadership. It recognises young Africans as existing leaders and changemakers who are already shaping the health of their communities.

The Africa CDC calls on member states, partners, and youth to join us as we work together towards an Africa where young people are engaged as equal partners and co-architects in building a safer, healthier, and prosperous continent for all.
```

#### Rank 4 — Youth Engagement and Participation in Global Health Strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 1)  
**Similarity:** 0.710080

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

#### Rank 5 — Chapter 4 — Success indicators for strategic objective 2

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 49  
**Similarity:** 0.705005

```text
Chapter 4 — Success indicators for strategic objective 2

Strategic objective: Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration

Indicators:
Number of events/youth dialogues organised annually to foster youth engagement on public health issues. Number of youths engaged through these platforms annually. Number of youth health champions trained in health programmes and initiatives annually. Number of youths reached out to communities annually. Number of youth health advocates recognised/awarded annually.
```

### 4. How does the strategy support youth-led partnerships?

**Assessment:** Useful core evidence at rank 2: page 36 includes continental networks, university outreach and multisectoral partnerships. The cover is ranked first and should not be treated as answer evidence. Enablers and youth responsibilities add context.

#### Rank 1 — Youth Engagement and Participation in Global Health Strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 1)  
**Similarity:** 0.787342

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

#### Rank 2 — Strategic objective 3: Youth-led and Youth-oriented Partnerships

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 36  
**Similarity:** 0.787017

```text
Strategic objective 3: Youth-led and Youth-oriented Partnerships

Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

## ACTIONS:

1. Facilitate and sponsor continental youth-led networks that promote public health initiatives, such as with the AU Bingwa Initiative and the Youth in Digital Health Network (see annex 1).

2. Work with universities to support youth-led networks across schools to develop and run community outreach projects.

3. Engage with and encourage multisectoral actors (e.g., NGOs, philanthropies, private sector) to partner with youth organisations and networks to run projects, encouraging multisectoral collaboration.
```

#### Rank 3 — DRIVERS AND ENABLERS

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 41  
**Similarity:** 0.777299

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

#### Rank 4 — Chapter 3 — Roles and responsibilities — Youth

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 43  
**Similarity:** 0.774017

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

#### Rank 5 — Chapter 4 — Success indicators for strategic objective 3

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 50  
**Similarity:** 0.772856

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

### 5. What approaches are proposed for youth workforce development?

**Assessment:** Strong primary hit: page 37 ranks first and contains fellowship, expertise audit, scholarships, job-shadowing, training, internship, mentorship, research courses and online tools. Indicator rows and annex overview are supporting evidence, not proof that programmes are currently available.

#### Rank 1 — Strategic objective 4: Talent/Workforce Development for Youth

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 37  
**Similarity:** 0.726730

```text
Strategic objective 4: Talent/Workforce Development for Youth

Develop programmes to expand the quantity and quality of the public health professional workforce, and recruit, train, mentor and retain diverse talents.

## ACTIONS:

1. Develop and expand tailored fellowship programmes such as the Young Professionals Programme (see annex 1) as a pipeline to build leadership capabilities and groom a new generation of young public health experts and leaders on the continent.

2. Conduct an annual audit of public health expertise to identify gaps and forecast investments needed. This audit will inform the design of evidence-based scholarship programmes by the Africa CDC that will be made available to qualified youths.

3. Provide job-shadowing, training, internship, and mentorship opportunities for talented youth to develop skills in high-demand areas identified by the annual audit, supporting job creation and access to dignified work opportunities.

4. Develop thematic summer programmes, abstract mentorship programmes and short courses to support young researchers and early career researchers in resource-limited settings.

5. Leverage online tools, such as virtual meeting platforms and e-learning through audiovisual training materials, to improve access to mentorship and training opportunities to more youth.
```

#### Rank 2 — Annex 1 — Proposed Flagship Projects

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 51  
**Similarity:** 0.722192

```text
Annex 1 — Proposed Flagship Projects

ANNEX 1: PROPOSED FLAGSHIP PROJECTS
The strategy incorporates several flagship projects aimed at driving transformative change across
the continent. These projects are designed to enhance operational efficiency, foster innovation, and
improve the overall effectiveness of the strategy. By focusing on key areas such as digital health
transformation/technology and innovation, advocacy, health promotion and community workforce
enlargement, youth talent and leadership development, mentorship, jobs creation, and greater youth
representation, the strategy aims to create a culture of continuous improvement and sustainable
growth. These flagship projects represent the Africa CDC’s commitment to achieving its strategic
objectives and positioning youths as the public health leaders of today and tomorrow in Africa.
```

#### Rank 3 — Chapter 4 — Success indicators for strategic objective 4

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 50  
**Similarity:** 0.701130

```text
Chapter 4 — Success indicators for strategic objective 4

Strategic objective: Develop programmes to expand the quantity and quality of the public health professional workforce, and recruit, train, mentor and retain diverse talents.

Indicators:
Number of fellowships (Young Professional Programmes) awarded and implemented annually. Number of mentorship events held annually. Updated and maintained roster of youth experts/mentees in public health. Number of job shadowing and consultancy opportunities provided annually (job creation). Number of scholarships and training provided annually. An annual audit of youth public health expertise in Africa report is conducted and provided. Number of short courses/programmes organised annually.
```

#### Rank 4 — Youth Engagement and Participation in Global Health Strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 1)  
**Similarity:** 0.698684

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

#### Rank 5 — Chapter 4 — Success indicators for strategic objective 3

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 50  
**Similarity:** 0.695832

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

### 6. How does the strategy propose financing youth-led initiatives?

**Assessment:** Strong primary hit: page 38 ranks first and includes small grants, innovation challenges, community advocacy support and scholarly grant awards. Lower ranks contain generic material; funding streams on page 42 and Bingwa Plus annex detail are not in the top five.

#### Rank 1 — Strategic objective 5: Financing Youth-led Initiatives

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 38  
**Similarity:** 0.783119

```text
Strategic objective 5: Financing Youth-led Initiatives

Develop and support sustainable continental and regional funding mechanisms for the implementation of youth-led programmes.

## ACTIONS:

1. Allocate small grants through initiatives like Bingwa Plus (see annex 1) for youth-led innovative projects and small-scale initiatives and launch innovation challenges to develop homegrown solutions to African challenges.

2. Support community-based youth advocacy and campaigns with tools, resources, and grants to enhance the effectiveness of grassroots initiatives and campaigns on public health matters.

3. Facilitate the development of a grant award programme for young persons who have done outstanding academic, research or scholarly work on African public health issues.
```

#### Rank 2 — Chapter 3 — Roles and responsibilities — Youth

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 43  
**Similarity:** 0.757709

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

#### Rank 3 — Contents

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 3)  
**Similarity:** 0.752748

```text
Contents

06 Foreword
07 Acknowledgements
08 Executive Summary
11 Background and context
11 The role of youth in public health in Africa
19 Africa CDC’s Strategic Plan (2023-2027) and the New Public Health Order for Africa
25 Chapter 1: About the strategy
25 Objective of the strategy
26 Value proposition
27 Guiding principles
29 Institutional mandate
33 Chapter 2: Strategic objectives
34 Strategic objective 1: Architectures for Youth Engagement
35 Strategic objective 2: Accessible and Inclusive Spaces
36 Strategic objective 3: Youth-led Oriented Partnerships
37 Strategic objective 4: Talent/Workforce Development
38 Strategic objective 5: Financing Youth-led Initiatives
41 Chapter 3: Enabling environment
41 Drivers and enablers
43 Roles and responsibilities
47 Chapter 4: Monitoring and evaluation
49 What does success look like?
51 Annex 1: Proposed Flagship Projects
```

#### Rank 4 — Executive Summary — The five strategic objectives

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 9  
**Similarity:** 0.751138

```text
Executive Summary — The five strategic objectives

The strategic objectives are:

### Architectures for Youth Engagement:
Develop a framework for mainstreaming meaningful youth engagement in Africa CDC’s work and the New Public Health Order.

### Accessible and Inclusive Spaces:
Create accessible spaces (physical and digital) for active youth collaboration and knowledge exchange.

### Youth-led and Youth-oriented Partnerships:
Empower youth-led partnerships and initiatives in public health through collaboration and resource provision.

### Talent/Workforce Development for Youth:
Expand the public health workforce by developing capacity through training, mentorship, fellowships, and scholarships.

### Financing for Youth-led Initiatives:
Establish sustainable funding mechanisms for youth-led programmes and innovation.

The Africa CDC Youth Engagement and Participation in Global Health Strategy is the first of its kind, aiming to mainstream African youth at all levels of Africa’s health service delivery, governance, and leadership. It recognises young Africans as existing leaders and changemakers who are already shaping the health of their communities.

The Africa CDC calls on member states, partners, and youth to join us as we work together towards an Africa where young people are engaged as equal partners and co-architects in building a safer, healthier, and prosperous continent for all.
```

#### Rank 5 — Youth Engagement and Participation in Global Health Strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 1)  
**Similarity:** 0.750730

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

### 7. What is the role of the Youth Advisory Team for Health?

**Assessment:** Strong primary hit: YAT4H responsibilities on page 43 rank first and cover youth representation, advice, inclusivity, timely implementation, transparency and M&E. Lower hits are broader youth context. Institutionalisation action on page 34 is not in the top five.

#### Rank 1 — Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 43  
**Similarity:** 0.780624

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

#### Rank 2 — What are young people doing?

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 15  
**Similarity:** 0.738499

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

#### Rank 3 — Youth Engagement and Participation in Global Health Strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 1)  
**Similarity:** 0.736735

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

#### Rank 4 — Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 22  
**Similarity:** 0.720902

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

#### Rank 5 — Chapter 4 — Success indicators for strategic objective 2

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 49  
**Similarity:** 0.716825

```text
Chapter 4 — Success indicators for strategic objective 2

Strategic objective: Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration

Indicators:
Number of events/youth dialogues organised annually to foster youth engagement on public health issues. Number of youths engaged through these platforms annually. Number of youth health champions trained in health programmes and initiatives annually. Number of youths reached out to communities annually. Number of youth health advocates recognised/awarded annually.
```

### 8. What does the strategy say about youth participation in policy and decision-making?

**Assessment:** Partial: youth roles (page 43), executive summary (page 8) and overview (page 9) offer relevant context, but the cover ranks first. Specific policy proposals on page 34, summits on page 35, value proposition on page 26 and guiding principles on page 27 are absent. Future answer generation should expand context instead of claiming comprehensive coverage.

#### Rank 1 — Youth Engagement and Participation in Global Health Strategy

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 1)  
**Similarity:** 0.789871

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

#### Rank 2 — Chapter 3 — Roles and responsibilities — Youth

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 43  
**Similarity:** 0.783638

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

#### Rank 3 — Executive Summary

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 8  
**Similarity:** 0.782170

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

#### Rank 4 — Contents

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** Unnumbered front matter (PDF page 3)  
**Similarity:** 0.774932

```text
Contents

06 Foreword
07 Acknowledgements
08 Executive Summary
11 Background and context
11 The role of youth in public health in Africa
19 Africa CDC’s Strategic Plan (2023-2027) and the New Public Health Order for Africa
25 Chapter 1: About the strategy
25 Objective of the strategy
26 Value proposition
27 Guiding principles
29 Institutional mandate
33 Chapter 2: Strategic objectives
34 Strategic objective 1: Architectures for Youth Engagement
35 Strategic objective 2: Accessible and Inclusive Spaces
36 Strategic objective 3: Youth-led Oriented Partnerships
37 Strategic objective 4: Talent/Workforce Development
38 Strategic objective 5: Financing Youth-led Initiatives
41 Chapter 3: Enabling environment
41 Drivers and enablers
43 Roles and responsibilities
47 Chapter 4: Monitoring and evaluation
49 What does success look like?
51 Annex 1: Proposed Flagship Projects
```

#### Rank 5 — Executive Summary — The five strategic objectives

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 9  
**Similarity:** 0.773325

```text
Executive Summary — The five strategic objectives

The strategic objectives are:

### Architectures for Youth Engagement:
Develop a framework for mainstreaming meaningful youth engagement in Africa CDC’s work and the New Public Health Order.

### Accessible and Inclusive Spaces:
Create accessible spaces (physical and digital) for active youth collaboration and knowledge exchange.

### Youth-led and Youth-oriented Partnerships:
Empower youth-led partnerships and initiatives in public health through collaboration and resource provision.

### Talent/Workforce Development for Youth:
Expand the public health workforce by developing capacity through training, mentorship, fellowships, and scholarships.

### Financing for Youth-led Initiatives:
Establish sustainable funding mechanisms for youth-led programmes and innovation.

The Africa CDC Youth Engagement and Participation in Global Health Strategy is the first of its kind, aiming to mainstream African youth at all levels of Africa’s health service delivery, governance, and leadership. It recognises young Africans as existing leaders and changemakers who are already shaping the health of their communities.

The Africa CDC calls on member states, partners, and youth to join us as we work together towards an Africa where young people are engaged as equal partners and co-architects in building a safer, healthier, and prosperous continent for all.
```

### 9. What are the implementation and monitoring mechanisms?

**Assessment:** Strong coverage: pages 47 and 48 rank first and second. Page 48 provides the technical working group, annual assessments, quarterly reviews, results matrix, final evaluation, external audit and feedback mechanisms. Partners, SMART indicators and coordination also appear.

#### Rank 1 — Chapter 4: Monitoring and evaluation

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 47  
**Similarity:** 0.749501

```text
Chapter 4: Monitoring and evaluation

A M&E mechanism will be established to rigorously oversee the strategy’sic plan’s implementation. To achieve the objectives and results of this planstrategy, the monitoring and evaluation will involve the Africa CDC staff, young people from different regions, youth participants in Africa CDC programmes, the Africa CDC YAT4H and other important stakeholders and partners.

Second Africa CDC Youth Pre-Conference. November 2023 - Lusaka, Zambia.
```

#### Rank 2 — Chapter 4 — Monitoring and evaluation

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 48  
**Similarity:** 0.731259

```text
Chapter 4 — Monitoring and evaluation

There will also be a technical working group that will monitor strategy implementation at various levels and conduct and/or oversee annual assessments, ensuring the strategic initiatives remain aligned with the strategy’s objectives. The technical working group will include representatives from the Africa CDC, partners, youth advisors, and will convene annually to critically analyse actions against the strategic objectives, the challenges encountered, and the solutions adapted to meet these challenges. To capture the incremental progress of the strategy, quarterly reviews will be systematically conducted across the strategic objectives by the Africa CDC Youth Programme.

At the core of the M&E framework is a results matrix, a tool designed to meticulously track the progress of activities towards achieving the strategic objectives. This matrix will detail specific outcomes and outputs, along with associated indicators and targets to measure performance.

At the end of the implementation of the strategy, a comprehensive evaluation study will be conducted to assess the results achieved. This final evaluation will be supplemented by an external audit to validate the findings. The findings will then be promptly communicated to all stakeholders. Integral to these evaluations is the consideration of gender disparities, and assessing how and whether gender-inclusive policies are developed and woven into Africa CDC’s health programmes.

In the spirit of accountability, decentralised feedback mechanisms will be established, utilising traditional and digital platforms to enable young people to contribute their insights on the strategy’s implementation in an inclusive manner to the technical working group.

Second Africa CDC Youth Pre-Conference. November 2023 - Lusaka, Zambia.
```

#### Rank 3 — Chapter 3 — Roles and responsibilities — International and local partners

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 44  
**Similarity:** 0.710072

```text
Chapter 3 — Roles and responsibilities — International and local partners

International and local partners: offer technical assistance to facilitate the execution of the strategy, especially in hard-to-reach communities which partners are uniquely placed to serve, thus enhancing its effectiveness, reach and efficiency. They will assist in mobilising the necessary resources to ensure the strategy’s successful implementation and provide support for its monitoring and evaluation to assess progress and outcomes. Additionally, partners will assist in identifying any gaps in the implementation process and offer pertinent recommendations to address these issues as needed.
```

#### Rank 4 — Chapter 4 — What does success look like?

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 49  
**Similarity:** 0.697000

```text
Chapter 4 — What does success look like?

The AU continues to strengthen systems for monitoring and reporting on youth engagement on the continent through performance indicators in the African Plan of Action for Youth Empowerment. Similarly, Africa CDC sets out monitoring roles in its strategic plan for actors on continental, regional and national levels.

This strategy objectives adhere to SMART principles – specific, measurable, achievable, relevant, and time-bound. In this vein, indicators developed against the objectives will align to these principles.
```

#### Rank 5 — DRIVERS AND ENABLERS

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 41  
**Similarity:** 0.685634

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

### 10. What areas can a young African interested in public health innovation contribute to?

**Assessment:** Useful thematic coverage: innovation/research on page 16 ranks first and names epidemiology, biomedical sciences, health apps, telemedicine, surveillance, information systems, AI and machine learning. Advocacy on page 15 also appears. The proposed innovation/network/funding annex projects are not in top five, so this is not a complete contribution or opportunity catalogue.

#### Rank 1 — Young Africans Pioneering Innovations and Research:

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 16  
**Similarity:** 0.804842

```text
Young Africans Pioneering Innovations and Research:

Health research and innovation represent critical arenas where young Africans play a pivotal role. Despite encountering significant challenges such as limited access to training, funding, and mentorship opportunities[13], young African researchers, both on the continent and within the diaspora, have emerged as trailblazers in scientific research and development across Africa. Their contributions span from epidemiology and public health to biomedical sciences and technology-driven solutions[14]. The contributions of these young researchers extend beyond addressing pressing health issues endemic to their regions to fostering collaborations that transcend geographical boundaries and contributing to health innovation on the continent.

Furthermore, from health apps to telemedicine, young Africans are at the vanguard, using their digital proficiency to tackle health challenges in novel and effective ways. This technological adeptness is enhancing healthcare delivery and is instrumental in disease surveillance and the management of health information systems. Emerging technologies, such as Artificial Intelligence (AI) and machine learning, offer additional opportunities for young Africans to test use cases for these technologies within the African health ecosystem. Several health technology start-ups on the continent are already innovating on digital health platforms and tools to bridge the gaps on access to healthcare in Africa.
```

#### Rank 2 — What are young people doing?

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 15  
**Similarity:** 0.794257

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

#### Rank 3 — Young Africans leading advocacy, activism, and policy:

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 15  
**Similarity:** 0.791652

```text
Young Africans leading advocacy, activism, and policy:

Young Africans are powerful advocates for public health. With increasing access to technology and social media, they are more connected and informed, with greater awareness and activism around public health issues, from local health crises to pandemics. They amplify crucial health issues, influencing public opinion and policy through relatable content creation and propagation. Harnessed meaningfully, their voices advocate for health rights, push for improved access to quality health services, and ensure that health policies are responsive to the needs of all segments of the population, not only their peers, but also their parents and wider communities.

Their involvement is also pivotal in policy development. The importance of including young voices in formulating health policies cannot be overemphasised, as they provide current and relevant perspectives leading to efficient, cost-effective, and successful policies and interventions. By involving youth in these processes at all levels, policies will be comprehensive and reflective of Africans’ diverse experiences and needs.
```

#### Rank 4 — THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 11  
**Similarity:** 0.790129

```text
THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

To improve Africa’s health and enhance public health practice and policy on the continent, engaging young people is critical. Africa has a burgeoning youth population, with individuals aged 15-35 constituting more than 65% of the total population[1] (the age range defined in the African Youth Charter)[2]. This demographic group plays a crucial role in addressing prevailing health challenges such as HIV/AIDS, malaria, and the more recent COVID-19 pandemic.

AU Bingwa East Africa regional training. November 2022 - Dar es Salam, Tanzania
```

#### Rank 5 — A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

**Source:** Youth Engagement and Participation in Global Health Strategy 2025–2028  
**Printed reference:** 18  
**Similarity:** 0.785159

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

## Institutionalisation diagnostic

### Unfiltered top-20 ranking

1. AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA — 19 — 0.835153
2. Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health — 22 — 0.829850
3. A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health — 18 — 0.825298
4. What are young people doing? — 15 — 0.821395
5. Executive Summary — The five strategic objectives — 9 — 0.817442
6. Executive Summary — 8 — 0.815946
7. Executive Summary — 8 — 0.814660
8. Contents — Unnumbered front matter (PDF page 3) — 0.811827
9. Chapter 2: Strategic objectives — 33 — 0.808062
10. A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health — 18 — 0.803725
11. THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA — 11 — 0.803307
12. Strategic objective 1: Architectures for Youth Engagement — 34 — 0.797169
13. Foreword — 6 — 0.795104
14. Annex 1 — Proposed Flagship Projects — Youth Voices — Annex 1 (unnumbered continuation; PDF page 53) — 0.792566
15. Annex 1 — Proposed Flagship Projects — 51 — 0.791808
16. OBJECTIVE OF THE STRATEGY — 25 — 0.791144
17. Chapter 3 — Roles and responsibilities — The Africa CDC — 43 — 0.789466
18. Foreword — 6 — 0.786142
19. Acknowledgements — 7 — 0.783580
20. Young people leading community engagement: — 15-16 — 0.782880

### Existing objective=1 filter (same question)

**Rank 1: Strategic objective 1: Architectures for Youth Engagement; printed page 34; similarity 0.797169**

```text
Strategic objective 1: Architectures for Youth Engagement

Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

## ACTIONS:

1. Implement a comprehensive strategy to mobilise, meaningfully engage and empower young people.

2. Commit human and financial resources to deliver and mainstream youth engagement across the Africa CDC programmes/divisions/activities.

3. Deliver reports on the state of youth engagement in public/global health in Africa at CPHIA.

4. Institutionalise the YAT4H through regular recruitment of the advisory team’s members and active engagement in policy decisions pertaining to youth and health at the Africa CDC. Embed the YAT4H in the architecture of the Youth Programme.

5. Prioritise the active involvement of youth at all stages of implementation and knowledge management on the Africa CDC Strategic Plan.
```

**Rank 2: Chapter 4 — Success indicators for strategic objective 1; printed page 49; similarity 0.764489**

```text
Chapter 4 — Success indicators for strategic objective 1

Strategic objective: Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

Indicators:
The Strategy for Youth Engagement and Participation in Global Health is fully implemented. Number of countries adopting the strategy at national levels. Number of RECs adopting and engaged to support the implementation of the Africa CDC Strategy for Youth at regional level. The YAT4H has been institutionalised. Number of youth experts engaged by the Africa CDC in knowledge exchange and data collection on health across the Africa CDC events and programmes annually. An annual state of youth engagement in global health activity held
```

## Rerun safeguards

- Source identity is derived deterministically from the exact PDF checksum; the existing source was reused.
- Stored chunks use the existing unique `(source_id, chunk_index)` key. Checksum/model/vector validation skips unchanged passages and prevents re-embedding charges.
- Every batch validates all provider indices and every vector before saving; a missing or invalid vector stops the run.
- Batches are sequential, ten items each. Only transient 429/5xx responses get bounded delayed retry; terminal failures stop and record a paused checkpoint. Resumption requires explicit operator recovery.
- The reviewed manifest is the rerunnable source of truth. Changes to the manifest must be deliberately reviewed before another import; arbitrary re-chunking is not performed on application page loads.
- The ingestion command is operator-only and not an exposed website endpoint. No secret values are stored in the repository.

## Not done

Live answer generation, AI Guide live mode, search reranking, current programme/application verification and exhaustive visual proof of every historical footnote remain outside this phase.
