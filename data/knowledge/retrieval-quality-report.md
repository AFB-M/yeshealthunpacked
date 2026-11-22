# YES!Health retrieval quality review

Evaluated 22 November 2026. The AI Guide remains in labelled demo mode. No frontend changes or answer-generation connection were made.

## Decision

**Targeted retrieval improved, but not yet uniformly sufficient for general grounded answer generation.** It is adequate for a limited, citation-checked pilot covering the five objectives, YAT4H, workforce, financing, M&E and innovation; broad formal-policy and responsibility questions still need additional coverage safeguards before activation. Activation was not authorised or performed.

## Root causes verified against actual results and stored chunks

- All ten original result sets were inspected, including every returned passage; fresh baseline searches reproduced all original passage IDs in the same order.
- The intact page-34 chunk includes architecture, programmes/divisions/activities, YAT4H institutionalisation, policy decisions and implementation. Semantic-only ranking put it at rank 12 for the original institutionalisation question; it was not missing from ingestion.
- The page-34 intent/actions are one coherent chunk (~1 KB), and page-43 actor roles are individually chunked. There is no evidence that bad boundaries or truncated institutional content require re-ingestion.
- Semantic rankings overvalue repeated Africa CDC/youth-engagement contextual language; cover/contents consume high-ranking slots. Query wording (structures/institutionalisation vs architecture/mainstreaming) contributes to missed precise actions.
- Metadata already has physical/printed pages, kind, objective number and source checksum. It was accurate, but semantic search did not use kind to remove reference/navigation material. Cross-cutting roles deliberately have no objective number; hard objective filtering cannot return them. This is a filter limitation, not permission to invent mappings.
- Institutional structures are not underrepresented in the corpus: objectives page 34, mandate pages 29–31, coordination page 41, and six actor-role passages pages 43–44 are present. Retrieval ranking underrepresents them.
- Embedding-quality failure was not demonstrated. Same stored model/vectors recover the key passage with hybrid ranking. No model/dimension change is justified.

## Changes and scope

- Added a separate read-only hybrid search function and search index, preserving the old semantic function for reproducible baseline comparison. Both obey verified-source access and strict source/objective/document-type filters.
- Search derives English weighted full-text features directly from existing section titles and content (titles weight A, body B). OR-term keyword retrieval complements the semantic candidate pool (40 each). Weighted reciprocal-rank fusion uses semantic weight 1, keyword weight 1.5 and rank constant 20; these are ranking settings, not truth/confidence scores.
- Exclude cover, contents, abbreviation lists, acknowledgements and reference-only chunks from the evidence pool; nothing is deleted. Executive summaries remain eligible because they contain substantive text.
- Search-only vocabulary bridges structures/coordination/institutionalisation to architecture, coordinate, mainstream and institutionalise, and links Youth Advisory Team for Health to YAT4H. These terms occur in the document. They do not alter source text or become fabricated metadata. Original user wording is still what gets embedded.
- Generic query boilerplate is removed only from keyword ranking; policy-decision queries retain policy/decision/making rather than broad participation tokens. No automatic hard objective filter is inferred.
- A first hybrid trial recovered institutions but displaced the objective overview and policy actions because length normalisation favoured tiny passages. Actual trial results were examined; length normalisation was removed and all fifteen questions rerun with the same vectors. The final comparison below is the resulting configuration.
- No diversity quota or artificial actor injection was added: fusion provides several sections without suppressing complementary chunks by a fixed page cap. Remaining actor coverage is explicitly documented rather than hidden.

## Integrity and verification

- **Document embeddings regenerated: 0. PDF re-ingestions: 0.** All 75 passages and 75 original embeddings remain, model google/gemini-embedding-2, exactly 3,072 dimensions; all live content checksums match. No source/objective metadata was rewritten.
- Only 15 query embeddings were generated for the baseline batch; all subsequent operator comparisons reused those exact vectors in temporary storage. End-to-end app verification independently embedded the same 15 questions and produced identical final passage-ID rankings.
- Every original and focused question was exercised through the actual retrieveChunks function from the running app; all fifteen matched the operator comparison. The demo response was submitted and rendered on desktop and mobile; no browser runtime errors occurred.
- Strict objective=1 returns only page 34 and the objective-1 indicator row on page 49; objective=2 returns only page 35 and its indicators. Existing source/type filters return matches; nonexistent source/type filters return zero. Shared responsibilities are not relabelled as objective-specific duties.
- Regression tests cover vocabulary boundaries, exact demo-mode state, all fifteen recorded live rankings, institutional recovery, exclusion of cover/contents, strict filters and the remaining focused-policy gap. These evaluation-fixture tests guard the report; live reruns are still required when ranking changes.

## Before-and-after overview

| Query | Primary evidence before → after | Assessment |
|---|---|---|
| 1. What are the five strategic objectives of YES!Health? | p. 9 rank 2 → p. 9 rank 1 | Complete five-objective overview moves from rank 2 to rank 1; other objectives’ indicator rows still occupy lower slots. |
| 2. What structures does Africa CDC propose to institutionalise youth engagement? | Absent from top five → p. 34 rank 2 | Page 34 moves from absent in top five (original top-20 rank 12) to rank 2. Page 41 coordination is recovered at rank 5; page 9 remains ahead of the detailed action list. |
| 3. What does the strategy propose regarding accessible spaces for young people? | p. 35 rank 1 → p. 35 rank 1 | Page 35 stays first; indicators remain supporting evidence. Cover and contents are removed. |
| 4. How does the strategy support youth-led partnerships? | p. 36 rank 2 → p. 36 rank 1 | Page 36 moves from rank 2 to first; useful enablers remain, but unrelated financing consumes a lower slot. |
| 5. What approaches are proposed for youth workforce development? | p. 37 rank 1 → p. 37 rank 1 | Page 37 stays first. Historical consultation at page 22 is weak supporting context, not a workforce action. |
| 6. How does the strategy propose financing youth-led initiatives? | p. 38 rank 1 → p. 38 rank 1 | Page 38 stays first; the objective-5 indicators are recovered, but partnership material is weaker. |
| 7. What is the role of the Youth Advisory Team for Health? | p. 43 rank 1 → p. 43 rank 1 | YAT4H responsibilities stay first and page 34 becomes additional context. Generic youth passages are not substitutes for the team’s specific responsibilities. |
| 8. What does the strategy say about youth participation in policy and decision-making? | Absent from top five → p. 15 rank 3, p. 34 rank 4 | Formal policy action on page 34 is recovered at rank 4; advocacy is rank 3. Broad institutional mandate and summary still lead; guiding principles page 27 and platforms page 35 remain absent. |
| 9. What are the implementation and monitoring mechanisms? | p. 47 rank 1, p. 48 rank 2 → p. 48 rank 1, p. 47 rank 2 | Both pages 47–48 remain the leading evidence (order reverses). Additional implementation support on pages 42–44 is relevant; success indicators are not in the final top five. |
| 10. What areas can a young African interested in public health innovation contribute to? | p. 16 rank 1 → p. 16 rank 1, p. 51 rank 3 | Innovation page 16 stays first and PHIC annex evidence enters rank 3. The framework on page 19 is weak; proposed projects must never be presented as open applications. |
| 11. How does Africa CDC plan to institutionalise youth engagement? | Absent from top five → p. 34 rank 2 | Page 34 moves into rank 2, with indicators at rank 3 and regional coordination page 41 at rank 5. Still no named organisational chart is asserted. |
| 12. What structures will coordinate youth participation within Africa CDC? | Absent from top five → p. 34 rank 2 | Page 34 and regional coordination page 41 move into ranks 2–3. Summary remains first; direct Africa CDC responsibility page 43 is rank 20 in diagnostic top-20 retrieval. |
| 13. What role does YAT4H play in youth engagement? | p. 43 rank 1 → p. 43 rank 1 | YAT4H stays first; page 34 remains available, now rank 3 rather than 2. Not every lower-rank youth passage is about YAT4H. |
| 14. How can young people participate in health policy decision-making? | p. 15 rank 2 → p. 15 rank 1 | Advocacy page 15 moves from rank 2 to rank 1; cover is removed. Formal institutional action page 34 remains outside top five (rank 7 in top-20), and pages 27 and 35 remain absent. Improved ranking but incomplete formal participation coverage. |
| 15. Which parts of Africa CDC are expected to coordinate youth engagement? | Absent from top five → p. 34 rank 2, p. 41 rank 3 | Page 34 enters rank 2 and coordination page 41 rank 3. Broad summary still ranks first; Africa CDC’s own responsibility page 43 is rank 16, and AUC support page 43 rank 6. Specific division names are not supplied by this passage and must not be invented. |

## Institutional metadata and missed evidence audit

### Chunk 37 — INSTITUTIONAL MANDATE
Printed reference: 29. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [29].

```text
INSTITUTIONAL MANDATE

The following are the main policy documents and decisions which provide the institutional mandate for the Africa CDC to develop and implement a strategy to engage youth in Africa on public health matters:

The Africa CDC Strategic Plan 2023 - 2027[17]: constitutes the central strategy, which underpins the work of the Africa CDC, with clear goals, objectives, and priorities to guide the delivery of health policy and programming in Africa. The Africa CDC Strategy for Youth Engagement and Participation in Global Health is complementary to the implementation of the Africa CDC Strategic Plan 2023-2027.

The New Public Health Order[18]: a framework of action developed to address the continent’s health challenges by promoting collaboration, innovation, and equitable access to healthcare. It emphasises strengthening health systems, addressing health inequalities, and increasing local capacity for disease prevention, detection, and response. Additionally, it prioritises community engagement, strategic partnerships, and leveraging technology to advance public health across Africa.

The AU Agenda 2063[19]: This is the blueprint for Africa’s development, outlining the aspirations and visions for the future of the continent. The AU Agenda 2063 provides the impetus for the AU’s policies, programmes and initiatives which cascades into the regional and national government bodies. This strategy specifically responds to Aspirations 1 and 6 of Agenda 2063.

The Africa Health Strategy (AHS)[20]: The AHS is a long-term plan (2016-2030) set up by the African Union to improve the health of people across Africa. A key focus of the strategy is achieving Universal Health Coverage (UHC) by 2030. Some of the strategic priorities for achieving this include:
```

### Chunk 40 — Chapter 1 — Institutional mandate
Printed reference: 30. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [30].

```text
Chapter 1 — Institutional mandate

The African Youth Charter[21]: Developed by the AU, the African Youth Charter outlines the rights, freedoms, and responsibilities of young people on the continent. It aims to promote the active participation, empowerment, and development of African youth. The charter recognises the significant role of young people in shaping the future of Africa and highlights their rights to education, healthcare, employment, and political participation. It also calls for the elimination of discrimination, violence, and exploitation against young people, and encourages their involvement in decision-making processes at all levels of society.

The AU Commission Youth Engagement Strategy: The African Governance Architecture-Youth Engagement Strategy (AGA-YES)[22]: Conceived at the Youth Consultation on the second annual High Level Dialogue on Democracy, Governance and Human Rights, which was held in Dakar, Senegal from 23 to 24 November 2013, it seeks to provide a guiding framework for AU Policy Organs and Regional Economic Communities (RECs) to ensure sustainable engagement of youth in democratic governance processes within the framework of the AGA (African Governance Architecture). It recognises youth as today and tomorrow’s leaders with the ability to create and lead innovative actions, programmes, and initiatives on the continent; youth as partners playing specific roles in defining and implementing democratic governance initiatives as an integral part of the AGA overall objective; and youth as beneficiaries of AU Organs and RECs actions, programmes, and initiatives.

The AU Continental Strategy on Education for Health and Wellbeing (EHW) of Young People in Africa[23]: The EHW Strategy built upon the regional commitments, initiatives, and global movements converging to improve learner well-being within the education context. These include the African Union Roadmap on Harnessing the Demographic Dividend through Investments in Youth (2016[24]), which urged countries to scale up age-appropriate and culturally sensitive education for reproductive health to avert the complications and challenges associated with early and unintended pregnancy (EUP) and sexually transmitted infections (STIs), including HIV, and their consequent impact on the development and well-being of young people.
```

### Chunk 44 — Strategic objective 1: Architectures for Youth Engagement
Printed reference: 34. Objective: 1. Kind: objective_intent_and_actions. Physical pages: [34].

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

### Chunk 49 — DRIVERS AND ENABLERS
Printed reference: 41. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [41].

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

### Chunk 51 — Chapter 3 — Roles and responsibilities — The Africa CDC
Printed reference: 43. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [43].

```text
Chapter 3 — Roles and responsibilities — The Africa CDC

The Africa CDC: oversees the execution of the Strategy for Youth Engagement and Participation in Global Health, spearheading its planning, monitoring, and reporting processes. The organisation will facilitate both physical and digital forums to encourage youth participation in the strategy’s implementation and ensure transparency and accountability. Furthermore, the Africa CDC will be responsible for securing necessary resources, engaging relevant stakeholders, and fostering partnerships essential for the successful realisation of the strategy. Additionally, it will aim to promote the uptake of the strategy across Member States to optimise its execution.
```

### Chunk 52 — Chapter 3 — Roles and responsibilities — Youth
Printed reference: 43. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [43].

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

### Chunk 53 — Chapter 3 — Roles and responsibilities — Africa CDC YAT4H
Printed reference: 43. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [43].

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

### Chunk 54 — Chapter 3 — Roles and responsibilities — AU Commission (AUC)
Printed reference: 43. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [43].

```text
Chapter 3 — Roles and responsibilities — AU Commission (AUC)

AU Commission (AUC): play a pivotal role in implementing the Africa CDC Strategy for Youth Engagement and Participation in Global Health by conducting widespread sensitisation efforts among the youth across the continent and integrating this strategy into the overarching Youth Engagement Strategy of the Commission. Through the Women, Gender and Youth Directorate, the Commission will support the mainstreaming of youth engagement and leadership into the activities of the Africa CDC.
```

### Chunk 56 — Chapter 3 — Roles and responsibilities — Member States
Printed reference: 44. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [44].

```text
Chapter 3 — Roles and responsibilities — Member States

Member States: align the Africa CDC Strategy for Youth Engagement and Participation in Global Health with national priorities and contexts by actively involving young individuals in the implementation of the New Public Health Order and the Africa CDC Strategic Plan at the national level. Member States should recognise and engage young people as knowledgeable contributors within national public health programmes, valuing their insights and expertise in shaping effective health interventions. Furthermore, Member States are to align their national youth policies with the principles and objectives of the strategy to ensure a cohesive and supportive framework for youth participation in public health initiatives.
```

### Chunk 57 — Chapter 3 — Roles and responsibilities — International and local partners
Printed reference: 44. Objective: none (cross-cutting/contextual). Kind: prose. Physical pages: [44].

```text
Chapter 3 — Roles and responsibilities — International and local partners

International and local partners: offer technical assistance to facilitate the execution of the strategy, especially in hard-to-reach communities which partners are uniquely placed to serve, thus enhancing its effectiveness, reach and efficiency. They will assist in mobilising the necessary resources to ensure the strategy’s successful implementation and provide support for its monitoring and evaluation to assess progress and outcomes. Additionally, partners will assist in identifying any gaps in the implementation process and offer pertinent recommendations to address these issues as needed.
```

## Full actual before-and-after passages

Relevance labels are an editorial assessment of the actual passages against each question, not an LLM judgement or a conversion of similarity into confidence. Every returned passage is reproduced unchanged below. Numeric page references are the source’s printed labels; unnumbered front matter remains explicitly unnumbered. All results are from the verified Africa CDC strategy, official reference: https://youth.africacdc.org/yeshealth-strategy/.

### 1. What are the five strategic objectives of YES!Health?

Complete five-objective overview moves from rank 2 to rank 1; other objectives’ indicator rows still occupy lower slots.

#### Before — original semantic ranking

**Rank 1: GUIDING PRINCIPLES**
Printed reference: 27. Cosine similarity: 0.767205 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
GUIDING PRINCIPLES

The YES! Health Strategy is guided by the following guiding principles which aim to foster a collaborative environment that empowers youth, centres innovation, and promotes inclusion to create lasting positive change:

Youth engagement: At its heart, this strategy will involve young people in decision-making processes and initiatives that affect their health and well-being. It will create opportunities for young people to participate in health-related policy development, research, knowledge development, programme implementation, and advocacy and awareness-raising campaigns.

Youth leadership: The strategy will create opportunities for youth leadership at all levels in the health sector. It will empower young people to take an active role in promoting health and well-being in their communities, at national, regional, continental, and global levels.

Multi-sectoral approach: Recognising that health is influenced by various social, economic, and environmental factors, the strategy aims to engage a diverse group of stakeholders, including from education, environment, finance, civil society, agriculture, and the private sector. The strategy will also seek integration across programmes and initiatives contributing to peace, security, stability, economic development, and sustainable development.

Collaboration: The strategy will utilise collaboration in addressing health issues faced by youth and their communities. It will promote collaboration and exchange both amongst youth and intergenerationally. It will also focus on interdisciplinary and multisectoral collaboration with people from diverse backgrounds, including but not limited to people working in creative disciplines, public servants, policymakers, public finance professionals, behavioural change specialists.
```

**Rank 2: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.764287 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 3: Chapter 1: About the strategy**
Printed reference: 25. Cosine similarity: 0.742952 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 1: About the strategy

The Africa CDC Youth Division will implement the Strategy for Youth Engagement and Participation in Global Health (YES! Health) for three years from 2025-2028.
```

**Rank 4: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.730453 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 5: Executive Summary**
Printed reference: 8. Cosine similarity: 0.723477 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

#### After — targeted hybrid ranking

**Rank 1: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.764287 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 2: Chapter 2: Strategic objectives**
Printed reference: 33. Cosine similarity: 0.714924 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 2: Strategic objectives

These strategic objectives provide the core actions for youth engagement aligned to the Africa CDC Strategic Plan 2023-2027. These objectives are built to respond to the six priorities of the strategic plan and the five pillars of the New Public Health Order.

Inaugural Africa CDC Youth Pre-Conference. December 2022 - Kigali, Rwanda
```

**Rank 3: Chapter 4 — Success indicators for strategic objective 3**
Printed reference: 50. Cosine similarity: 0.696244 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

**Rank 4: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.730453 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 5: Chapter 4 — Success indicators for strategic objective 2**
Printed reference: 49. Cosine similarity: 0.703791 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 4 — Success indicators for strategic objective 2

Strategic objective: Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration

Indicators:
Number of events/youth dialogues organised annually to foster youth engagement on public health issues. Number of youths engaged through these platforms annually. Number of youth health champions trained in health programmes and initiatives annually. Number of youths reached out to communities annually. Number of youth health advocates recognised/awarded annually.
```

### 2. What structures does Africa CDC propose to institutionalise youth engagement?

Page 34 moves from absent in top five (original top-20 rank 12) to rank 2. Page 41 coordination is recovered at rank 5; page 9 remains ahead of the detailed action list.

#### Before — original semantic ranking

**Rank 1: AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA**
Printed reference: 19. Cosine similarity: 0.835153 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

*The Africa CDC, a continental autonomous health agency of the AU, was officially inaugurated in January 2017. Its primary mandate is to foster Member States’ public health innovations and initiatives, enhancing national health institutions’ capacity to effectively combat disease threats and pandemics alongside the myriad challenges these crises entail.*

Africa CDC Youth Engagement Strategy Consultation Workshop. February 2024 - Addis Ababa, Ethiopia

The Africa CDC works to realise the vision of a New Public Health Order for Africa (NPHO), a public health policy framework fortifying the continent’s preparedness for future health emergencies. The NPHO advocates for a unified continental strategy underpinned by five foundational pillars to redress prevailing global health disparities.
```

**Rank 2: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.829850 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

**Rank 3: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.825298 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

**Rank 4: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.821395 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 5: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.817442 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

#### After — targeted hybrid ranking

**Rank 1: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.817442 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 2: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.797169 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 3: Executive Summary**
Printed reference: 8. Cosine similarity: 0.814660 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

**Rank 4: Chapter 4 — Success indicators for strategic objective 1**
Printed reference: 49. Cosine similarity: 0.764489 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 1

Strategic objective: Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

Indicators:
The Strategy for Youth Engagement and Participation in Global Health is fully implemented. Number of countries adopting the strategy at national levels. Number of RECs adopting and engaged to support the implementation of the Africa CDC Strategy for Youth at regional level. The YAT4H has been institutionalised. Number of youth experts engaged by the Africa CDC in knowledge exchange and data collection on health across the Africa CDC events and programmes annually. An annual state of youth engagement in global health activity held
```

**Rank 5: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.767018 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

### 3. What does the strategy propose regarding accessible spaces for young people?

Page 35 stays first; indicators remain supporting evidence. Cover and contents are removed.

#### Before — original semantic ranking

**Rank 1: Strategic objective 2: Accessible and Inclusive Spaces**
Printed reference: 35. Cosine similarity: 0.724888 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 2: Contents**
Printed reference: Unnumbered front matter (PDF page 3). Cosine similarity: 0.718740 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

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

**Rank 3: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.711542 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 4: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.710080 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 2**
Printed reference: 49. Cosine similarity: 0.705005 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 2

Strategic objective: Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration

Indicators:
Number of events/youth dialogues organised annually to foster youth engagement on public health issues. Number of youths engaged through these platforms annually. Number of youth health champions trained in health programmes and initiatives annually. Number of youths reached out to communities annually. Number of youth health advocates recognised/awarded annually.
```

#### After — targeted hybrid ranking

**Rank 1: Strategic objective 2: Accessible and Inclusive Spaces**
Printed reference: 35. Cosine similarity: 0.724888 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 2: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.711542 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 3: Chapter 4 — Success indicators for strategic objective 2**
Printed reference: 49. Cosine similarity: 0.705005 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 2

Strategic objective: Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration

Indicators:
Number of events/youth dialogues organised annually to foster youth engagement on public health issues. Number of youths engaged through these platforms annually. Number of youth health champions trained in health programmes and initiatives annually. Number of youths reached out to communities annually. Number of youth health advocates recognised/awarded annually.
```

**Rank 4: Strategic objective 4: Talent/Workforce Development for Youth**
Printed reference: 37. Cosine similarity: 0.666946 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 5: Executive Summary**
Printed reference: 8. Cosine similarity: 0.654985 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

### 4. How does the strategy support youth-led partnerships?

Page 36 moves from rank 2 to first; useful enablers remain, but unrelated financing consumes a lower slot.

#### Before — original semantic ranking

**Rank 1: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.787342 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

**Rank 2: Strategic objective 3: Youth-led and Youth-oriented Partnerships**
Printed reference: 36. Cosine similarity: 0.787017 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Strategic objective 3: Youth-led and Youth-oriented Partnerships

Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

## ACTIONS:

1. Facilitate and sponsor continental youth-led networks that promote public health initiatives, such as with the AU Bingwa Initiative and the Youth in Digital Health Network (see annex 1).

2. Work with universities to support youth-led networks across schools to develop and run community outreach projects.

3. Engage with and encourage multisectoral actors (e.g., NGOs, philanthropies, private sector) to partner with youth organisations and networks to run projects, encouraging multisectoral collaboration.
```

**Rank 3: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.777299 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

**Rank 4: Chapter 3 — Roles and responsibilities — Youth**
Printed reference: 43. Cosine similarity: 0.774017 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 3**
Printed reference: 50. Cosine similarity: 0.772856 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

#### After — targeted hybrid ranking

**Rank 1: Strategic objective 3: Youth-led and Youth-oriented Partnerships**
Printed reference: 36. Cosine similarity: 0.787017 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Strategic objective 3: Youth-led and Youth-oriented Partnerships

Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

## ACTIONS:

1. Facilitate and sponsor continental youth-led networks that promote public health initiatives, such as with the AU Bingwa Initiative and the Youth in Digital Health Network (see annex 1).

2. Work with universities to support youth-led networks across schools to develop and run community outreach projects.

3. Engage with and encourage multisectoral actors (e.g., NGOs, philanthropies, private sector) to partner with youth organisations and networks to run projects, encouraging multisectoral collaboration.
```

**Rank 2: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.766327 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 3: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.777299 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

**Rank 4: Chapter 4 — Success indicators for strategic objective 3**
Printed reference: 50. Cosine similarity: 0.772856 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

**Rank 5: Strategic objective 5: Financing Youth-led Initiatives**
Printed reference: 38. Cosine similarity: 0.740417 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Strategic objective 5: Financing Youth-led Initiatives

Develop and support sustainable continental and regional funding mechanisms for the implementation of youth-led programmes.

## ACTIONS:

1. Allocate small grants through initiatives like Bingwa Plus (see annex 1) for youth-led innovative projects and small-scale initiatives and launch innovation challenges to develop homegrown solutions to African challenges.

2. Support community-based youth advocacy and campaigns with tools, resources, and grants to enhance the effectiveness of grassroots initiatives and campaigns on public health matters.

3. Facilitate the development of a grant award programme for young persons who have done outstanding academic, research or scholarly work on African public health issues.
```

### 5. What approaches are proposed for youth workforce development?

Page 37 stays first. Historical consultation at page 22 is weak supporting context, not a workforce action.

#### Before — original semantic ranking

**Rank 1: Strategic objective 4: Talent/Workforce Development for Youth**
Printed reference: 37. Cosine similarity: 0.726730 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 2: Annex 1 — Proposed Flagship Projects**
Printed reference: 51. Cosine similarity: 0.722192 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 3: Chapter 4 — Success indicators for strategic objective 4**
Printed reference: 50. Cosine similarity: 0.701130 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 4

Strategic objective: Develop programmes to expand the quantity and quality of the public health professional workforce, and recruit, train, mentor and retain diverse talents.

Indicators:
Number of fellowships (Young Professional Programmes) awarded and implemented annually. Number of mentorship events held annually. Updated and maintained roster of youth experts/mentees in public health. Number of job shadowing and consultancy opportunities provided annually (job creation). Number of scholarships and training provided annually. An annual audit of youth public health expertise in Africa report is conducted and provided. Number of short courses/programmes organised annually.
```

**Rank 4: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.698684 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 3**
Printed reference: 50. Cosine similarity: 0.695832 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

#### After — targeted hybrid ranking

**Rank 1: Strategic objective 4: Talent/Workforce Development for Youth**
Printed reference: 37. Cosine similarity: 0.726730 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 2: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.689604 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 3: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.677920 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

**Rank 4: Annex 1 — Proposed Flagship Projects**
Printed reference: 51. Cosine similarity: 0.722192 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 5: Chapter 4 — Success indicators for strategic objective 4**
Printed reference: 50. Cosine similarity: 0.701130 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 4

Strategic objective: Develop programmes to expand the quantity and quality of the public health professional workforce, and recruit, train, mentor and retain diverse talents.

Indicators:
Number of fellowships (Young Professional Programmes) awarded and implemented annually. Number of mentorship events held annually. Updated and maintained roster of youth experts/mentees in public health. Number of job shadowing and consultancy opportunities provided annually (job creation). Number of scholarships and training provided annually. An annual audit of youth public health expertise in Africa report is conducted and provided. Number of short courses/programmes organised annually.
```

### 6. How does the strategy propose financing youth-led initiatives?

Page 38 stays first; the objective-5 indicators are recovered, but partnership material is weaker.

#### Before — original semantic ranking

**Rank 1: Strategic objective 5: Financing Youth-led Initiatives**
Printed reference: 38. Cosine similarity: 0.783119 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Strategic objective 5: Financing Youth-led Initiatives

Develop and support sustainable continental and regional funding mechanisms for the implementation of youth-led programmes.

## ACTIONS:

1. Allocate small grants through initiatives like Bingwa Plus (see annex 1) for youth-led innovative projects and small-scale initiatives and launch innovation challenges to develop homegrown solutions to African challenges.

2. Support community-based youth advocacy and campaigns with tools, resources, and grants to enhance the effectiveness of grassroots initiatives and campaigns on public health matters.

3. Facilitate the development of a grant award programme for young persons who have done outstanding academic, research or scholarly work on African public health issues.
```

**Rank 2: Chapter 3 — Roles and responsibilities — Youth**
Printed reference: 43. Cosine similarity: 0.757709 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

**Rank 3: Contents**
Printed reference: Unnumbered front matter (PDF page 3). Cosine similarity: 0.752748 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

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

**Rank 4: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.751138 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 5: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.750730 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

#### After — targeted hybrid ranking

**Rank 1: Strategic objective 5: Financing Youth-led Initiatives**
Printed reference: 38. Cosine similarity: 0.783119 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Strategic objective 5: Financing Youth-led Initiatives

Develop and support sustainable continental and regional funding mechanisms for the implementation of youth-led programmes.

## ACTIONS:

1. Allocate small grants through initiatives like Bingwa Plus (see annex 1) for youth-led innovative projects and small-scale initiatives and launch innovation challenges to develop homegrown solutions to African challenges.

2. Support community-based youth advocacy and campaigns with tools, resources, and grants to enhance the effectiveness of grassroots initiatives and campaigns on public health matters.

3. Facilitate the development of a grant award programme for young persons who have done outstanding academic, research or scholarly work on African public health issues.
```

**Rank 2: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.751138 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 3: Strategic objective 3: Youth-led and Youth-oriented Partnerships**
Printed reference: 36. Cosine similarity: 0.719273 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Strategic objective 3: Youth-led and Youth-oriented Partnerships

Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

## ACTIONS:

1. Facilitate and sponsor continental youth-led networks that promote public health initiatives, such as with the AU Bingwa Initiative and the Youth in Digital Health Network (see annex 1).

2. Work with universities to support youth-led networks across schools to develop and run community outreach projects.

3. Engage with and encourage multisectoral actors (e.g., NGOs, philanthropies, private sector) to partner with youth organisations and networks to run projects, encouraging multisectoral collaboration.
```

**Rank 4: Chapter 4 — Success indicators for strategic objective 3**
Printed reference: 50. Cosine similarity: 0.723462 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 5**
Printed reference: 50. Cosine similarity: 0.730319 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 5

Strategic objective: Develop and support sustainable continental and regional funding mechanisms for the implementation of youth-led programmes.

Indicators:
Special funds institutionalised and aimed at supporting youth-led programmes/projects and activities. Number of public health innovation challenges organised annually. Number of innovation projects supported annually. Number of grant awards given to young public health scholars annually.
```

### 7. What is the role of the Youth Advisory Team for Health?

YAT4H responsibilities stay first and page 34 becomes additional context. Generic youth passages are not substitutes for the team’s specific responsibilities.

#### Before — original semantic ranking

**Rank 1: Chapter 3 — Roles and responsibilities — Africa CDC YAT4H**
Printed reference: 43. Cosine similarity: 0.780624 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

**Rank 2: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.738499 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 3: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.736735 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

**Rank 4: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.720902 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 2**
Printed reference: 49. Cosine similarity: 0.716825 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 4 — Success indicators for strategic objective 2

Strategic objective: Facilitate accessible and inclusive spaces (physical and digital) for active and meaningful youth engagement and collaboration

Indicators:
Number of events/youth dialogues organised annually to foster youth engagement on public health issues. Number of youths engaged through these platforms annually. Number of youth health champions trained in health programmes and initiatives annually. Number of youths reached out to communities annually. Number of youth health advocates recognised/awarded annually.
```

#### After — targeted hybrid ranking

**Rank 1: Chapter 3 — Roles and responsibilities — Africa CDC YAT4H**
Printed reference: 43. Cosine similarity: 0.780624 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

**Rank 2: THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA**
Printed reference: 11. Cosine similarity: 0.698355 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

To improve Africa’s health and enhance public health practice and policy on the continent, engaging young people is critical. Africa has a burgeoning youth population, with individuals aged 15-35 constituting more than 65% of the total population[1] (the age range defined in the African Youth Charter)[2]. This demographic group plays a crucial role in addressing prevailing health challenges such as HIV/AIDS, malaria, and the more recent COVID-19 pandemic.

AU Bingwa East Africa regional training. November 2022 - Dar es Salam, Tanzania
```

**Rank 3: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.702952 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 4: Chapter 3 — Roles and responsibilities — Member States**
Printed reference: 44. Cosine similarity: 0.705587 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 3 — Roles and responsibilities — Member States

Member States: align the Africa CDC Strategy for Youth Engagement and Participation in Global Health with national priorities and contexts by actively involving young individuals in the implementation of the New Public Health Order and the Africa CDC Strategic Plan at the national level. Member States should recognise and engage young people as knowledgeable contributors within national public health programmes, valuing their insights and expertise in shaping effective health interventions. Furthermore, Member States are to align their national youth policies with the principles and objectives of the strategy to ensure a cohesive and supportive framework for youth participation in public health initiatives.
```

**Rank 5: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.720902 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

### 8. What does the strategy say about youth participation in policy and decision-making?

Formal policy action on page 34 is recovered at rank 4; advocacy is rank 3. Broad institutional mandate and summary still lead; guiding principles page 27 and platforms page 35 remain absent.

#### Before — original semantic ranking

**Rank 1: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.789871 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

**Rank 2: Chapter 3 — Roles and responsibilities — Youth**
Printed reference: 43. Cosine similarity: 0.783638 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

**Rank 3: Executive Summary**
Printed reference: 8. Cosine similarity: 0.782170 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

**Rank 4: Contents**
Printed reference: Unnumbered front matter (PDF page 3). Cosine similarity: 0.774932 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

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

**Rank 5: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.773325 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

#### After — targeted hybrid ranking

**Rank 1: Executive Summary**
Printed reference: 8. Cosine similarity: 0.742064 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

**Rank 2: INSTITUTIONAL MANDATE**
Printed reference: 29. Cosine similarity: 0.720952 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
INSTITUTIONAL MANDATE

The following are the main policy documents and decisions which provide the institutional mandate for the Africa CDC to develop and implement a strategy to engage youth in Africa on public health matters:

The Africa CDC Strategic Plan 2023 - 2027[17]: constitutes the central strategy, which underpins the work of the Africa CDC, with clear goals, objectives, and priorities to guide the delivery of health policy and programming in Africa. The Africa CDC Strategy for Youth Engagement and Participation in Global Health is complementary to the implementation of the Africa CDC Strategic Plan 2023-2027.

The New Public Health Order[18]: a framework of action developed to address the continent’s health challenges by promoting collaboration, innovation, and equitable access to healthcare. It emphasises strengthening health systems, addressing health inequalities, and increasing local capacity for disease prevention, detection, and response. Additionally, it prioritises community engagement, strategic partnerships, and leveraging technology to advance public health across Africa.

The AU Agenda 2063[19]: This is the blueprint for Africa’s development, outlining the aspirations and visions for the future of the continent. The AU Agenda 2063 provides the impetus for the AU’s policies, programmes and initiatives which cascades into the regional and national government bodies. This strategy specifically responds to Aspirations 1 and 6 of Agenda 2063.

The Africa Health Strategy (AHS)[20]: The AHS is a long-term plan (2016-2030) set up by the African Union to improve the health of people across Africa. A key focus of the strategy is achieving Universal Health Coverage (UHC) by 2030. Some of the strategic priorities for achieving this include:
```

**Rank 3: Young Africans leading advocacy, activism, and policy:**
Printed reference: 15. Cosine similarity: 0.697689 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Young Africans leading advocacy, activism, and policy:

Young Africans are powerful advocates for public health. With increasing access to technology and social media, they are more connected and informed, with greater awareness and activism around public health issues, from local health crises to pandemics. They amplify crucial health issues, influencing public opinion and policy through relatable content creation and propagation. Harnessed meaningfully, their voices advocate for health rights, push for improved access to quality health services, and ensure that health policies are responsive to the needs of all segments of the population, not only their peers, but also their parents and wider communities.

Their involvement is also pivotal in policy development. The importance of including young voices in formulating health policies cannot be overemphasised, as they provide current and relevant perspectives leading to efficient, cost-effective, and successful policies and interventions. By involving youth in these processes at all levels, policies will be comprehensive and reflective of Africans’ diverse experiences and needs.
```

**Rank 4: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.738643 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 5: Chapter 3 — Roles and responsibilities — Member States**
Printed reference: 44. Cosine similarity: 0.739842 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — Member States

Member States: align the Africa CDC Strategy for Youth Engagement and Participation in Global Health with national priorities and contexts by actively involving young individuals in the implementation of the New Public Health Order and the Africa CDC Strategic Plan at the national level. Member States should recognise and engage young people as knowledgeable contributors within national public health programmes, valuing their insights and expertise in shaping effective health interventions. Furthermore, Member States are to align their national youth policies with the principles and objectives of the strategy to ensure a cohesive and supportive framework for youth participation in public health initiatives.
```

### 9. What are the implementation and monitoring mechanisms?

Both pages 47–48 remain the leading evidence (order reverses). Additional implementation support on pages 42–44 is relevant; success indicators are not in the final top five.

#### Before — original semantic ranking

**Rank 1: Chapter 4: Monitoring and evaluation**
Printed reference: 47. Cosine similarity: 0.749501 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 4: Monitoring and evaluation

A M&E mechanism will be established to rigorously oversee the strategy’sic plan’s implementation. To achieve the objectives and results of this planstrategy, the monitoring and evaluation will involve the Africa CDC staff, young people from different regions, youth participants in Africa CDC programmes, the Africa CDC YAT4H and other important stakeholders and partners.

Second Africa CDC Youth Pre-Conference. November 2023 - Lusaka, Zambia.
```

**Rank 2: Chapter 4 — Monitoring and evaluation**
Printed reference: 48. Cosine similarity: 0.731259 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 4 — Monitoring and evaluation

There will also be a technical working group that will monitor strategy implementation at various levels and conduct and/or oversee annual assessments, ensuring the strategic initiatives remain aligned with the strategy’s objectives. The technical working group will include representatives from the Africa CDC, partners, youth advisors, and will convene annually to critically analyse actions against the strategic objectives, the challenges encountered, and the solutions adapted to meet these challenges. To capture the incremental progress of the strategy, quarterly reviews will be systematically conducted across the strategic objectives by the Africa CDC Youth Programme.

At the core of the M&E framework is a results matrix, a tool designed to meticulously track the progress of activities towards achieving the strategic objectives. This matrix will detail specific outcomes and outputs, along with associated indicators and targets to measure performance.

At the end of the implementation of the strategy, a comprehensive evaluation study will be conducted to assess the results achieved. This final evaluation will be supplemented by an external audit to validate the findings. The findings will then be promptly communicated to all stakeholders. Integral to these evaluations is the consideration of gender disparities, and assessing how and whether gender-inclusive policies are developed and woven into Africa CDC’s health programmes.

In the spirit of accountability, decentralised feedback mechanisms will be established, utilising traditional and digital platforms to enable young people to contribute their insights on the strategy’s implementation in an inclusive manner to the technical working group.

Second Africa CDC Youth Pre-Conference. November 2023 - Lusaka, Zambia.
```

**Rank 3: Chapter 3 — Roles and responsibilities — International and local partners**
Printed reference: 44. Cosine similarity: 0.710072 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — International and local partners

International and local partners: offer technical assistance to facilitate the execution of the strategy, especially in hard-to-reach communities which partners are uniquely placed to serve, thus enhancing its effectiveness, reach and efficiency. They will assist in mobilising the necessary resources to ensure the strategy’s successful implementation and provide support for its monitoring and evaluation to assess progress and outcomes. Additionally, partners will assist in identifying any gaps in the implementation process and offer pertinent recommendations to address these issues as needed.
```

**Rank 4: Chapter 4 — What does success look like?**
Printed reference: 49. Cosine similarity: 0.697000 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — What does success look like?

The AU continues to strengthen systems for monitoring and reporting on youth engagement on the continent through performance indicators in the African Plan of Action for Youth Empowerment. Similarly, Africa CDC sets out monitoring roles in its strategic plan for actors on continental, regional and national levels.

This strategy objectives adhere to SMART principles – specific, measurable, achievable, relevant, and time-bound. In this vein, indicators developed against the objectives will align to these principles.
```

**Rank 5: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.685634 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

#### After — targeted hybrid ranking

**Rank 1: Chapter 4 — Monitoring and evaluation**
Printed reference: 48. Cosine similarity: 0.731259 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 4 — Monitoring and evaluation

There will also be a technical working group that will monitor strategy implementation at various levels and conduct and/or oversee annual assessments, ensuring the strategic initiatives remain aligned with the strategy’s objectives. The technical working group will include representatives from the Africa CDC, partners, youth advisors, and will convene annually to critically analyse actions against the strategic objectives, the challenges encountered, and the solutions adapted to meet these challenges. To capture the incremental progress of the strategy, quarterly reviews will be systematically conducted across the strategic objectives by the Africa CDC Youth Programme.

At the core of the M&E framework is a results matrix, a tool designed to meticulously track the progress of activities towards achieving the strategic objectives. This matrix will detail specific outcomes and outputs, along with associated indicators and targets to measure performance.

At the end of the implementation of the strategy, a comprehensive evaluation study will be conducted to assess the results achieved. This final evaluation will be supplemented by an external audit to validate the findings. The findings will then be promptly communicated to all stakeholders. Integral to these evaluations is the consideration of gender disparities, and assessing how and whether gender-inclusive policies are developed and woven into Africa CDC’s health programmes.

In the spirit of accountability, decentralised feedback mechanisms will be established, utilising traditional and digital platforms to enable young people to contribute their insights on the strategy’s implementation in an inclusive manner to the technical working group.

Second Africa CDC Youth Pre-Conference. November 2023 - Lusaka, Zambia.
```

**Rank 2: Chapter 4: Monitoring and evaluation**
Printed reference: 47. Cosine similarity: 0.749501 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 4: Monitoring and evaluation

A M&E mechanism will be established to rigorously oversee the strategy’sic plan’s implementation. To achieve the objectives and results of this planstrategy, the monitoring and evaluation will involve the Africa CDC staff, young people from different regions, youth participants in Africa CDC programmes, the Africa CDC YAT4H and other important stakeholders and partners.

Second Africa CDC Youth Pre-Conference. November 2023 - Lusaka, Zambia.
```

**Rank 3: Chapter 3 — Drivers and enablers**
Printed reference: 42. Cosine similarity: 0.680353 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Drivers and enablers

Knowledge generation and management: Generating and disseminating evidence and knowledge on young youth engagement in public health is critical to developing needs-based activities and efficiently allocating resources during the strategy’s implementation. By establishing a knowledge hub and promoting the contribution of youth to the body of knowledge in Africa, Africa CDC can facilitate informed decision-making, innovation, and continuous learning. This, in turn, will strengthen the strategy’s adaptability and effectiveness.

Monitoring and evaluation (M&E): A robust M&E framework is essential for assessing the progress, outcomes, and impact of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. This framework should include clear indicators, benchmarks, and feedback mechanisms to track performance and gather insights from participants. Regular M&E allows for the identification of successes and challenges in real time, enabling timely adjustments to strategies and interventions. This continuous learning loop is critical for ensuring the strategy remains responsive to the needs of youth and achieves its intended goals.

Funding: For this strategy to be implementable, sustainable, and scalable, securing sustained funding is critical. The Africa CDC will explore various funding streams, including international donors, government allocations, private sector partnerships, and innovative financing mechanisms, to support the diverse components of the youth engagement strategy and ensure that planned activities can be executed effectively.

Second Africa CDC Youth Pre-Conference 2023 - Lusaka, Zambia.
```

**Rank 4: Chapter 3 — Roles and responsibilities — International and local partners**
Printed reference: 44. Cosine similarity: 0.710072 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — International and local partners

International and local partners: offer technical assistance to facilitate the execution of the strategy, especially in hard-to-reach communities which partners are uniquely placed to serve, thus enhancing its effectiveness, reach and efficiency. They will assist in mobilising the necessary resources to ensure the strategy’s successful implementation and provide support for its monitoring and evaluation to assess progress and outcomes. Additionally, partners will assist in identifying any gaps in the implementation process and offer pertinent recommendations to address these issues as needed.
```

**Rank 5: Chapter 3 — Roles and responsibilities — Africa CDC YAT4H**
Printed reference: 43. Cosine similarity: 0.665031 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

### 10. What areas can a young African interested in public health innovation contribute to?

Innovation page 16 stays first and PHIC annex evidence enters rank 3. The framework on page 19 is weak; proposed projects must never be presented as open applications.

#### Before — original semantic ranking

**Rank 1: Young Africans Pioneering Innovations and Research:**
Printed reference: 16. Cosine similarity: 0.804842 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Young Africans Pioneering Innovations and Research:

Health research and innovation represent critical arenas where young Africans play a pivotal role. Despite encountering significant challenges such as limited access to training, funding, and mentorship opportunities[13], young African researchers, both on the continent and within the diaspora, have emerged as trailblazers in scientific research and development across Africa. Their contributions span from epidemiology and public health to biomedical sciences and technology-driven solutions[14]. The contributions of these young researchers extend beyond addressing pressing health issues endemic to their regions to fostering collaborations that transcend geographical boundaries and contributing to health innovation on the continent.

Furthermore, from health apps to telemedicine, young Africans are at the vanguard, using their digital proficiency to tackle health challenges in novel and effective ways. This technological adeptness is enhancing healthcare delivery and is instrumental in disease surveillance and the management of health information systems. Emerging technologies, such as Artificial Intelligence (AI) and machine learning, offer additional opportunities for young Africans to test use cases for these technologies within the African health ecosystem. Several health technology start-ups on the continent are already innovating on digital health platforms and tools to bridge the gaps on access to healthcare in Africa.
```

**Rank 2: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.794257 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 3: Young Africans leading advocacy, activism, and policy:**
Printed reference: 15. Cosine similarity: 0.791652 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Young Africans leading advocacy, activism, and policy:

Young Africans are powerful advocates for public health. With increasing access to technology and social media, they are more connected and informed, with greater awareness and activism around public health issues, from local health crises to pandemics. They amplify crucial health issues, influencing public opinion and policy through relatable content creation and propagation. Harnessed meaningfully, their voices advocate for health rights, push for improved access to quality health services, and ensure that health policies are responsive to the needs of all segments of the population, not only their peers, but also their parents and wider communities.

Their involvement is also pivotal in policy development. The importance of including young voices in formulating health policies cannot be overemphasised, as they provide current and relevant perspectives leading to efficient, cost-effective, and successful policies and interventions. By involving youth in these processes at all levels, policies will be comprehensive and reflective of Africans’ diverse experiences and needs.
```

**Rank 4: THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA**
Printed reference: 11. Cosine similarity: 0.790129 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

To improve Africa’s health and enhance public health practice and policy on the continent, engaging young people is critical. Africa has a burgeoning youth population, with individuals aged 15-35 constituting more than 65% of the total population[1] (the age range defined in the African Youth Charter)[2]. This demographic group plays a crucial role in addressing prevailing health challenges such as HIV/AIDS, malaria, and the more recent COVID-19 pandemic.

AU Bingwa East Africa regional training. November 2022 - Dar es Salam, Tanzania
```

**Rank 5: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.785159 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

#### After — targeted hybrid ranking

**Rank 1: Young Africans Pioneering Innovations and Research:**
Printed reference: 16. Cosine similarity: 0.804842 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Young Africans Pioneering Innovations and Research:

Health research and innovation represent critical arenas where young Africans play a pivotal role. Despite encountering significant challenges such as limited access to training, funding, and mentorship opportunities[13], young African researchers, both on the continent and within the diaspora, have emerged as trailblazers in scientific research and development across Africa. Their contributions span from epidemiology and public health to biomedical sciences and technology-driven solutions[14]. The contributions of these young researchers extend beyond addressing pressing health issues endemic to their regions to fostering collaborations that transcend geographical boundaries and contributing to health innovation on the continent.

Furthermore, from health apps to telemedicine, young Africans are at the vanguard, using their digital proficiency to tackle health challenges in novel and effective ways. This technological adeptness is enhancing healthcare delivery and is instrumental in disease surveillance and the management of health information systems. Emerging technologies, such as Artificial Intelligence (AI) and machine learning, offer additional opportunities for young Africans to test use cases for these technologies within the African health ecosystem. Several health technology start-ups on the continent are already innovating on digital health platforms and tools to bridge the gaps on access to healthcare in Africa.
```

**Rank 2: Young Africans leading advocacy, activism, and policy:**
Printed reference: 15. Cosine similarity: 0.791652 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Young Africans leading advocacy, activism, and policy:

Young Africans are powerful advocates for public health. With increasing access to technology and social media, they are more connected and informed, with greater awareness and activism around public health issues, from local health crises to pandemics. They amplify crucial health issues, influencing public opinion and policy through relatable content creation and propagation. Harnessed meaningfully, their voices advocate for health rights, push for improved access to quality health services, and ensure that health policies are responsive to the needs of all segments of the population, not only their peers, but also their parents and wider communities.

Their involvement is also pivotal in policy development. The importance of including young voices in formulating health policies cannot be overemphasised, as they provide current and relevant perspectives leading to efficient, cost-effective, and successful policies and interventions. By involving youth in these processes at all levels, policies will be comprehensive and reflective of Africans’ diverse experiences and needs.
```

**Rank 3: Annex 1 — Proposed Flagship Projects — Public Health Innovation Challenge (PHIC)**
Printed reference: 51. Cosine similarity: 0.746850 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Annex 1 — Proposed Flagship Projects — Public Health Innovation Challenge (PHIC)

Public Health Innovation Challenge (PHIC) (Enabler A) An annual thematic public health innovation challenge targeted at youth-led organisations who are providing agile tech solutions in healthcare at local, national, regional, and continental levels. It will culminate in a finale at the annual YPC where the winner will be awarded seed funding to support scaling up their innovation.
```

**Rank 4: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.785159 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

**Rank 5: AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA**
Printed reference: 19. Cosine similarity: 0.752073 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

*The Africa CDC, a continental autonomous health agency of the AU, was officially inaugurated in January 2017. Its primary mandate is to foster Member States’ public health innovations and initiatives, enhancing national health institutions’ capacity to effectively combat disease threats and pandemics alongside the myriad challenges these crises entail.*

Africa CDC Youth Engagement Strategy Consultation Workshop. February 2024 - Addis Ababa, Ethiopia

The Africa CDC works to realise the vision of a New Public Health Order for Africa (NPHO), a public health policy framework fortifying the continent’s preparedness for future health emergencies. The NPHO advocates for a unified continental strategy underpinned by five foundational pillars to redress prevailing global health disparities.
```

### 11. How does Africa CDC plan to institutionalise youth engagement?

Page 34 moves into rank 2, with indicators at rank 3 and regional coordination page 41 at rank 5. Still no named organisational chart is asserted.

#### Before — original semantic ranking

**Rank 1: AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA**
Printed reference: 19. Cosine similarity: 0.840915 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

*The Africa CDC, a continental autonomous health agency of the AU, was officially inaugurated in January 2017. Its primary mandate is to foster Member States’ public health innovations and initiatives, enhancing national health institutions’ capacity to effectively combat disease threats and pandemics alongside the myriad challenges these crises entail.*

Africa CDC Youth Engagement Strategy Consultation Workshop. February 2024 - Addis Ababa, Ethiopia

The Africa CDC works to realise the vision of a New Public Health Order for Africa (NPHO), a public health policy framework fortifying the continent’s preparedness for future health emergencies. The NPHO advocates for a unified continental strategy underpinned by five foundational pillars to redress prevailing global health disparities.
```

**Rank 2: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.838542 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

**Rank 3: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.829112 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 4: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.825717 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

**Rank 5: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.818876 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

#### After — targeted hybrid ranking

**Rank 1: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.818876 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 2: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.801544 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 3: Chapter 4 — Success indicators for strategic objective 1**
Printed reference: 49. Cosine similarity: 0.771154 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 1

Strategic objective: Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

Indicators:
The Strategy for Youth Engagement and Participation in Global Health is fully implemented. Number of countries adopting the strategy at national levels. Number of RECs adopting and engaged to support the implementation of the Africa CDC Strategy for Youth at regional level. The YAT4H has been institutionalised. Number of youth experts engaged by the Africa CDC in knowledge exchange and data collection on health across the Africa CDC events and programmes annually. An annual state of youth engagement in global health activity held
```

**Rank 4: Executive Summary**
Printed reference: 8. Cosine similarity: 0.812309 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

**Rank 5: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.776583 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

### 12. What structures will coordinate youth participation within Africa CDC?

Page 34 and regional coordination page 41 move into ranks 2–3. Summary remains first; direct Africa CDC responsibility page 43 is rank 20 in diagnostic top-20 retrieval.

#### Before — original semantic ranking

**Rank 1: AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA**
Printed reference: 19. Cosine similarity: 0.845832 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

*The Africa CDC, a continental autonomous health agency of the AU, was officially inaugurated in January 2017. Its primary mandate is to foster Member States’ public health innovations and initiatives, enhancing national health institutions’ capacity to effectively combat disease threats and pandemics alongside the myriad challenges these crises entail.*

Africa CDC Youth Engagement Strategy Consultation Workshop. February 2024 - Addis Ababa, Ethiopia

The Africa CDC works to realise the vision of a New Public Health Order for Africa (NPHO), a public health policy framework fortifying the continent’s preparedness for future health emergencies. The NPHO advocates for a unified continental strategy underpinned by five foundational pillars to redress prevailing global health disparities.
```

**Rank 2: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.841923 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

**Rank 3: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.836056 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 4: Executive Summary**
Printed reference: 8. Cosine similarity: 0.822724 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

**Rank 5: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.822458 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

#### After — targeted hybrid ranking

**Rank 1: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.820850 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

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

**Rank 2: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.797368 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 3: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.796910 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

**Rank 4: Executive Summary**
Printed reference: 8. Cosine similarity: 0.821425 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 1**
Printed reference: 49. Cosine similarity: 0.767800 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 1

Strategic objective: Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

Indicators:
The Strategy for Youth Engagement and Participation in Global Health is fully implemented. Number of countries adopting the strategy at national levels. Number of RECs adopting and engaged to support the implementation of the Africa CDC Strategy for Youth at regional level. The YAT4H has been institutionalised. Number of youth experts engaged by the Africa CDC in knowledge exchange and data collection on health across the Africa CDC events and programmes annually. An annual state of youth engagement in global health activity held
```

### 13. What role does YAT4H play in youth engagement?

YAT4H stays first; page 34 remains available, now rank 3 rather than 2. Not every lower-rank youth passage is about YAT4H.

#### Before — original semantic ranking

**Rank 1: Chapter 3 — Roles and responsibilities — Africa CDC YAT4H**
Printed reference: 43. Cosine similarity: 0.758876 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

**Rank 2: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.745017 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 3: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.736381 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 4: Executive Summary**
Printed reference: 8. Cosine similarity: 0.730574 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

**Rank 5: Chapter 4 — Success indicators for strategic objective 3**
Printed reference: 50. Cosine similarity: 0.729482 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 4 — Success indicators for strategic objective 3

Strategic objective: Empower and promote youth-oriented partnerships in public health initiatives by providing resources and collaboration with diverse and multi-sectoral stakeholders.

Indicators:
Number of youth-led networks and the Africa CDC Public Health Corps (AfPHC) established on the continent annually. Number of youths trained through AfPHC annually. Number of local community projects implemented annually in collaboration with universities. Number of youths engaged annually in these initiatives/ outreach projects.
```

#### After — targeted hybrid ranking

**Rank 1: Chapter 3 — Roles and responsibilities — Africa CDC YAT4H**
Printed reference: 43. Cosine similarity: 0.758876 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Chapter 3 — Roles and responsibilities — Africa CDC YAT4H

Africa CDC YAT4H[26]: serve as representatives of the African youth and provide advice to the Africa CDC leadership on the implementation of the strategy by considering young people’s meaningful participation and engagement on public health and ensuring inclusivity. The advisory team will also support the Africa CDC in ensuring timely and efficient implementation of the strategy, maintaining a transparent and responsive approach to meeting set objectives, and the monitoring and evaluation of the strategy’s implementation.
```

**Rank 2: THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA**
Printed reference: 11. Cosine similarity: 0.701336 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

To improve Africa’s health and enhance public health practice and policy on the continent, engaging young people is critical. Africa has a burgeoning youth population, with individuals aged 15-35 constituting more than 65% of the total population[1] (the age range defined in the African Youth Charter)[2]. This demographic group plays a crucial role in addressing prevailing health challenges such as HIV/AIDS, malaria, and the more recent COVID-19 pandemic.

AU Bingwa East Africa regional training. November 2022 - Dar es Salam, Tanzania
```

**Rank 3: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.745017 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 4: Chapter 3 — Roles and responsibilities — Youth**
Printed reference: 43. Cosine similarity: 0.714346 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 3 — Roles and responsibilities — Youth

Youth: actively participate in amplifying and implementing the strategy and will be instrumental in demonstrating its value and engaging with their peers. They will also assist in the mobilisation of resources, as well as in the execution, monitoring, and evaluation of the strategy to ensure its effectiveness. They are expected to collaborate with pertinent organisations to expedite the strategy’s implementation, ensuring a more comprehensive and impactful approach. Through advocacy efforts, young people will encourage Member States to adapt and integrate the action plan within the framework of the Youth Engagement Strategy, aligning national efforts with continental objectives.
```

**Rank 5: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.736381 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

### 14. How can young people participate in health policy decision-making?

Advocacy page 15 moves from rank 2 to rank 1; cover is removed. Formal institutional action page 34 remains outside top five (rank 7 in top-20), and pages 27 and 35 remain absent. Improved ranking but incomplete formal participation coverage.

#### Before — original semantic ranking

**Rank 1: Youth Engagement and Participation in Global Health Strategy**
Printed reference: Unnumbered front matter (PDF page 1). Cosine similarity: 0.809480 (not confidence).
Assessment: Low-information navigation/front matter; not answer evidence.

```text
Youth Engagement and Participation in Global Health Strategy

2025-2028
```

**Rank 2: Young Africans leading advocacy, activism, and policy:**
Printed reference: 15. Cosine similarity: 0.808191 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Young Africans leading advocacy, activism, and policy:

Young Africans are powerful advocates for public health. With increasing access to technology and social media, they are more connected and informed, with greater awareness and activism around public health issues, from local health crises to pandemics. They amplify crucial health issues, influencing public opinion and policy through relatable content creation and propagation. Harnessed meaningfully, their voices advocate for health rights, push for improved access to quality health services, and ensure that health policies are responsive to the needs of all segments of the population, not only their peers, but also their parents and wider communities.

Their involvement is also pivotal in policy development. The importance of including young voices in formulating health policies cannot be overemphasised, as they provide current and relevant perspectives leading to efficient, cost-effective, and successful policies and interventions. By involving youth in these processes at all levels, policies will be comprehensive and reflective of Africans’ diverse experiences and needs.
```

**Rank 3: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.772289 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

**Rank 4: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.766185 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 5: THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA**
Printed reference: 11. Cosine similarity: 0.764993 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

To improve Africa’s health and enhance public health practice and policy on the continent, engaging young people is critical. Africa has a burgeoning youth population, with individuals aged 15-35 constituting more than 65% of the total population[1] (the age range defined in the African Youth Charter)[2]. This demographic group plays a crucial role in addressing prevailing health challenges such as HIV/AIDS, malaria, and the more recent COVID-19 pandemic.

AU Bingwa East Africa regional training. November 2022 - Dar es Salam, Tanzania
```

#### After — targeted hybrid ranking

**Rank 1: Young Africans leading advocacy, activism, and policy:**
Printed reference: 15. Cosine similarity: 0.808191 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
Young Africans leading advocacy, activism, and policy:

Young Africans are powerful advocates for public health. With increasing access to technology and social media, they are more connected and informed, with greater awareness and activism around public health issues, from local health crises to pandemics. They amplify crucial health issues, influencing public opinion and policy through relatable content creation and propagation. Harnessed meaningfully, their voices advocate for health rights, push for improved access to quality health services, and ensure that health policies are responsive to the needs of all segments of the population, not only their peers, but also their parents and wider communities.

Their involvement is also pivotal in policy development. The importance of including young voices in formulating health policies cannot be overemphasised, as they provide current and relevant perspectives leading to efficient, cost-effective, and successful policies and interventions. By involving youth in these processes at all levels, policies will be comprehensive and reflective of Africans’ diverse experiences and needs.
```

**Rank 2: Executive Summary**
Printed reference: 8. Cosine similarity: 0.739322 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

**Rank 3: A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 18. Cosine similarity: 0.772289 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
A case for the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*In the wake of the COVID-19 pandemic, there has been a seismic shift towards emphasising the importance of robust primary healthcare systems, accelerating the adoption of digital health technologies, and highlighting the need for global health security.*

The pandemic also spurred a greater focus on mental health and well-being and reshaped public attitudes and policy towards health financing and health workforce development. While these priorities have come to the forefront, they have not displaced long-standing issues on equity, access, education, and funding that continue to impact Africa’s health. There is a renewed necessity for more agile strategies which can respond to the healthcare needs of today.

Despite young people’s active participation in public health efforts, there is currently no cohesive youth engagement strategy focused on health that specifically targets African youth. All non-AU strategies have the cutoff age for youth at 24, which excludes a large swathe of youth aged 15-25 as defined by the AU. While existing strategies contribute various elements to what could be a comprehensive approach, there currently appears to be no singular, all-encompassing strategy in place. There is therefore an opportunity to program with these specific demographic characteristics in mind.

A second glaring absence is the strategic engagement of youth in Africa’s health tech sector. This is not to say that initiatives encompassing innovation and technology do not exist; however, they are not codified in policies and strategies that guide engagement. This is a massive gap, given the reliance on technology on carrying out our daily lives, and on potentially solving some of the more persistent health challenges the continent is facing.

Finally, most of the existing youth-focused strategies focus on sexual and reproductive health and rights (SRHR). While this is a major public health issue for young people in Africa, it does not solely encapsulate the breadth of public health issues young Africans must grapple with, especially in a post-pandemic and digitally borderless world.
```

**Rank 4: What are young people doing?**
Printed reference: 15. Cosine similarity: 0.766185 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
What are young people doing?

*At the Africa CDC, the role of youth is multifaceted and critical. Youth embody the spirit of innovation, advocacy, and active participation essential for advancing public health across the continent. They are not just beneficiaries of health policies; they are active contributors and innovators, reaching communities that large organisations struggle to access. In Africa, young people are at the forefront of finding solutions to the continent’s health challenges.*
```

**Rank 5: THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA**
Printed reference: 11. Cosine similarity: 0.764993 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
THE ROLE OF YOUTH IN PUBLIC HEALTH IN AFRICA

To improve Africa’s health and enhance public health practice and policy on the continent, engaging young people is critical. Africa has a burgeoning youth population, with individuals aged 15-35 constituting more than 65% of the total population[1] (the age range defined in the African Youth Charter)[2]. This demographic group plays a crucial role in addressing prevailing health challenges such as HIV/AIDS, malaria, and the more recent COVID-19 pandemic.

AU Bingwa East Africa regional training. November 2022 - Dar es Salam, Tanzania
```

### 15. Which parts of Africa CDC are expected to coordinate youth engagement?

Page 34 enters rank 2 and coordination page 41 rank 3. Broad summary still ranks first; Africa CDC’s own responsibility page 43 is rank 16, and AUC support page 43 rank 6. Specific division names are not supplied by this passage and must not be invented.

#### Before — original semantic ranking

**Rank 1: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.823184 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 2: AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA**
Printed reference: 19. Cosine similarity: 0.822640 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
AFRICA CDC’S STRATEGIC PLAN (2023-2027) AND THE NEW PUBLIC HEALTH ORDER FOR AFRICA

*The Africa CDC, a continental autonomous health agency of the AU, was officially inaugurated in January 2017. Its primary mandate is to foster Member States’ public health innovations and initiatives, enhancing national health institutions’ capacity to effectively combat disease threats and pandemics alongside the myriad challenges these crises entail.*

Africa CDC Youth Engagement Strategy Consultation Workshop. February 2024 - Addis Ababa, Ethiopia

The Africa CDC works to realise the vision of a New Public Health Order for Africa (NPHO), a public health policy framework fortifying the continent’s preparedness for future health emergencies. The NPHO advocates for a unified continental strategy underpinned by five foundational pillars to redress prevailing global health disparities.
```

**Rank 3: Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health**
Printed reference: 22. Cosine similarity: 0.818340 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Development of the Africa CDC Strategy for Youth Engagement and Participation in Global Health

*It is in this context that the Africa CDC was keen to involve young Africans in the process of shaping the Africa CDC’s Strategy for Youth Engagement and Participation in Global Health through the organisation of three major youth consultation meetings.*

The first youth consultation was held from 24 to 25 November 2023 in Lusaka, Zambia, during the Youth Pre-Conference (2023) on Public Health. This framework allowed 250 young participants from all over Africa to reflect on the current state of the New Public Health Order for Africa, share their role in each of the five pillars and suggest innovative solutions that can enhance meaningful youth engagement to health challenges.

The second highlight was the consultation of 271 young people through a virtual survey from December 2023 to January 2024. The aim was to engage young people from the continent who did not take part in the Lusaka YPC by answering key questions, identifying challenges faced by young people and sharing innovative ideas and recommendations.

The consolidation of these two consultations made it possible to develop the first draft of the Africa CDC Strategy for Youth Engagement and Participation in Global Health with clear alignment with the Africa CDC Strategic Plan 2023-2027. Following this, a third consultation was held in February 2024 with young experts and Africa CDC staff at the Africa CDC headquarters in Addis Ababa. During this consultation, 25 participants - youth leaders including those involved in the AU Bingwa initiative, members of the YAT4H and other young people - gave their meaningful inputs and provided vital recommendations to support the development of various sections of the strategy.

The final draft was then revised and approved by the Africa CDC leadership with contributions from various divisions and subject matters.
```

**Rank 4: Executive Summary**
Printed reference: 8. Cosine similarity: 0.817154 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

The Africa CDC Strategy for Youth Engagement and Participation in Global Health, 2025-2028, is designed to mobilise, empower, and engage young Africans in shaping the continent’s public health future. The strategy has five strategic objectives, developed, and refined through an extensive consultation process with the Africa CDC Divisions’ representatives, the YAT4H, youth delegates at the Africa CDC YPC 2023, and other young public health professionals from various AU Member States.
```

**Rank 5: Chapter 2: Strategic objectives**
Printed reference: 33. Cosine similarity: 0.816312 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Chapter 2: Strategic objectives

These strategic objectives provide the core actions for youth engagement aligned to the Africa CDC Strategic Plan 2023-2027. These objectives are built to respond to the six priorities of the strategic plan and the five pillars of the New Public Health Order.

Inaugural Africa CDC Youth Pre-Conference. December 2022 - Kigali, Rwanda
```

#### After — targeted hybrid ranking

**Rank 1: Executive Summary — The five strategic objectives**
Printed reference: 9. Cosine similarity: 0.823184 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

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

**Rank 2: Strategic objective 1: Architectures for Youth Engagement**
Printed reference: 34. Cosine similarity: 0.806584 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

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

**Rank 3: DRIVERS AND ENABLERS**
Printed reference: 41. Cosine similarity: 0.789114 (not confidence).
Assessment: Directly relevant primary evidence for the requested topic.

```text
DRIVERS AND ENABLERS

Partnerships: Strategic partnerships are crucial for successful implementation of the Africa CDC Strategy for Youth Engagement and Participation in Global Health. By collaborating with a diverse range of stakeholders, including non-governmental organisations, civil society organisations, private sector entities, educational institutions, and youth-led organisations, the Africa CDC will leverage a wealth of expertise, resources, and networks. These partnerships will also enable the pooling of resources, sharing of best practices, and amplification of outreach efforts, ensuring that the youth engagement strategy is robust, inclusive, and far-reaching.

Coordination: Effective coordination among Regional Coordinating Centres (RCCs), Member States, Regional Economic Communities (RECs), and partners is fundamental to the strategy’s success. This involves establishing clear communication channels, aligning objectives and activities, and ensuring that all stakeholders are engaged and informed throughout the process. Engaging with RCCs and Member States also ensures that the strategy is tailored to the specific needs and contexts of different regions, enhancing its relevance and effectiveness.
```

**Rank 4: Chapter 4 — Success indicators for strategic objective 1**
Printed reference: 49. Cosine similarity: 0.771667 (not confidence).
Assessment: Relevant supporting context; not necessarily the requested action or actor.

```text
Chapter 4 — Success indicators for strategic objective 1

Strategic objective: Develop an architecture to coordinate and mainstream youth engagement within the Africa CDC.

Indicators:
The Strategy for Youth Engagement and Participation in Global Health is fully implemented. Number of countries adopting the strategy at national levels. Number of RECs adopting and engaged to support the implementation of the Africa CDC Strategy for Youth at regional level. The YAT4H has been institutionalised. Number of youth experts engaged by the Africa CDC in knowledge exchange and data collection on health across the Africa CDC events and programmes annually. An annual state of youth engagement in global health activity held
```

**Rank 5: Executive Summary**
Printed reference: 8. Cosine similarity: 0.803532 (not confidence).
Assessment: Weak/contextual match; do not use as the sole basis for the requested answer.

```text
Executive Summary

Africa’s youth, aged 15-35 and constituting over 65% of the continent’s population, play a crucial role in addressing prevailing health challenges such as HIV/AIDS, Malaria, and the more recent COVID-19 pandemic. Their innovative solutions and active participation in health systems and community outreach programmes are vital to building a safer and healthier Africa, as well as achieving global health security. However, despite their contributions, they remain underrepresented, with their voices largely unheard and ideas often overlooked in public health leadership, policy, and decision-making spaces.

The Africa Centres for Disease Control and Prevention (Africa CDC), as a continental health agency established to strengthen the capacity of Member States to detect, prevent, and quickly and effectively respond to disease threats, recognises the value that youth bring to advancing health security on the continent and globally. African youth, embodying the spirit of innovation, advocacy, and active participation, with an inherent understanding of their communities’ unique challenges, are crucial partners for the Africa CDC’s health promotion, health innovation and disease prevention efforts.

Ensuring that youth are meaningfully engaged in all aspects of health programming, including governance, is crucial to harnessing their full potential for Africa’s health security and prosperity. Recognising this, the Africa CDC has been engaging African youth through initiatives such as the African Union (AU) COVID-19 Vaccination Bingwa Initiative, the Africa CDC’s inaugural Youth Advisory Team for Health (YAT4H), and its annual Youth Pre-Conference (YPC).

This document presents the Africa CDC Strategy for Youth Engagement and Participation in Global Health, which builds on the Africa CDC’s prior youth engagement efforts to create an enabling policy environment for youth engagement and leadership within Africa CDC and Africa’s public health architecture at large.
```

## Remaining weaknesses and next-step boundary

- Broad executive-summary language can still precede specific institutional actions. Formal policy wording changes can leave page 34 outside top five; focused policy participation still misses guiding principles and continental/global platform actions.
- Direct responsibility passages can rank too low: page 43 Africa CDC is rank 20/16 for two coordination queries despite being present. Do not treat generic coordination evidence as a full allocation of actor duties.
- Other objective indicator rows and historical contextual paragraphs still occupy some lower slots. Top-five recall is not complete, and topK=20 diagnostics are not a silent replacement for the requested top-five comparison.
- Before a general grounded answer step, add a specifically evaluated context-completeness check/section expansion for formal-policy and actor-role questions, citation validation, abstention on insufficient evidence, and a held-out query set. No LLM, hidden live mode, fabricated organisation chart, inferred duties or claims of currently open programmes were introduced.

Evidence files in the project: retrieval-before.json, retrieval-after.json, retrieval-browser-verified.json, retrieval-diagnostics.json, retrieval-filter-checks.json.

Skill used: Embeddings and retrieval in apps.
