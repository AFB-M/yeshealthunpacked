import { z } from "zod";
export const insufficientEvidence =
  "I couldn't find enough information in the official YES!Health Strategy to answer that reliably.";
export const answerSchema = z
  .object({
    supported: z.boolean(),
    statements: z.array(z.object({ text: z.string(), evidenceIds: z.array(z.string()) }).strict()),
    responseMode: z.enum(["informational", "personal", "comparison"]),
    navigation: z
      .object({
        fit: z.string(),
        contributions: z.array(z.string()),
        recommendation: z.string(),
        actions: z.array(z.string()),
        uncertainty: z.string(),
      })
      .strict(),
    clarification: z.string(),
  })
  .strict();
export type GroundedAnswer = z.infer<typeof answerSchema>;
export type Evidence = {
  id: string;
  content: string;
  section_title: string | null;
  page_number: string | null;
  objective_number: number | null;
  source_title: string;
  source_url: string | null;
};
export type GuideCitation = {
  id: string;
  title: string;
  section: string;
  page: string;
  url: string;
};
export function validateAnswer(answer: GroundedAnswer, evidence: Evidence[]) {
  const byId = new Map(evidence.map((p) => [p.id, p]));
  const used = new Set<string>();
  if (!answer.supported || !answer.statements.length)
    return {
      text: insufficientEvidence + (answer.clarification ? `\n\n${answer.clarification}` : ""),
      citations: [] as GuideCitation[],
    };
  for (const statement of answer.statements) {
    if (!statement.evidenceIds.length || statement.evidenceIds.some((id) => !byId.has(id)))
      return { text: insufficientEvidence, citations: [] as GuideCitation[] };
    statement.evidenceIds.forEach((id) => used.add(id));
    // Citation numbers and links are exclusively supplied by the server, not generated prose.
    if (/https?:\/\/|\b(?:p\.|pp\.|page\s+\d)/i.test(statement.text))
      return { text: insufficientEvidence, citations: [] as GuideCitation[] };
  }
  // Interpretations cannot introduce fabricated links, page labels or citation markers either.
  const navigationValues = [
    answer.navigation.fit,
    answer.navigation.recommendation,
    answer.navigation.uncertainty,
    ...answer.navigation.contributions,
    ...answer.navigation.actions,
  ];
  if (navigationValues.some((text) => /https?:\/\/|\b(?:p\.|pp\.|page\s+\d)|\[\d+\]/i.test(text)))
    return { text: insufficientEvidence, citations: [] as GuideCitation[] };
  const citations: GuideCitation[] = [];
  for (const id of used) {
    const p = byId.get(id);
    if (!p || !p.source_url?.startsWith("https://"))
      return { text: insufficientEvidence, citations: [] as GuideCitation[] };
    citations.push({
      id,
      title: p.source_title,
      section: p.section_title ?? "Strategy passage",
      page: p.page_number ?? "Printed page not available",
      url: p.source_url,
    });
  }
  const statements = answer.statements.map(
    (s) =>
      `${s.text} ${s.evidenceIds.map((id) => `[${citations.findIndex((p) => p.id === id) + 1}]`).join(" ")}`,
  );
  return {
    text: `**What the strategy says**\n\n${statements.join("\n\n")}${navigationText(answer)}${answer.clarification ? `\n\n${answer.clarification}` : ""}`,
    citations,
  };
}

function navigationText(answer: GroundedAnswer) {
  // Factual requests never gain an unsolicited personal plan.
  if (answer.responseMode === "informational") return "";
  const n = answer.navigation;
  const sections: string[] = [];
  if (n.fit) sections.push(`**Where you fit — interpretation**\n\n${n.fit}`);
  if (answer.responseMode === "personal" && n.contributions.length)
    sections.push(
      `**What you could bring — potential contributions**\n\n${n.contributions
        .slice(0, 3)
        .map((s) => `- ${s}`)
        .join("\n")}`,
    );
  if (n.recommendation)
    sections.push(`**Suggested focus — interpretation**\n\n${n.recommendation}`);
  if (answer.responseMode === "personal" && n.actions.length)
    sections.push(
      `**What you could do next — suggested actions**\n\n${n.actions
        .slice(0, 5)
        .map((s, i) => `${i + 1}. ${s}`)
        .join("\n")}`,
    );
  if (n.uncertainty) sections.push(n.uncertainty);
  return sections.length ? `\n\n${sections.join("\n\n")}` : "";
}

export function redactPersonalInfo(text: string) {
  return text
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email removed]")
    .replace(/\+?\d[\d ()-]{8,}\d/g, "[phone removed]");
}
export function needsCurrentInformation(question: string) {
  return /\b(currently|right now|today|latest|deadline|apply now|open (?:africa|fellowship|grant)|currently open)\b/i.test(
    question,
  );
}
