import { objectives } from "@/data/strategy";
export type GuideReply = { text: string; reference: string };
export function createMockReply(question: string, context?: string): GuideReply {
  const q = question.toLowerCase();
  const contextual = objectives.find((o) => context?.includes(`Objective ${o.id}`));
  const objective = objectives.find((o) => q.includes(`objective ${o.id}`)) ?? contextual;
  if (objective)
    return {
      text: `**${objective.title}**\n\n${objective.description}\n\nPossible ways to explore this area:\n${objective.pathways.map((p) => `- ${p}`).join("\n")}\n\nThese are illustrative participation ideas, not verified commitments or official opportunities. What part connects with your interests?`,
      reference: `Sample source reference · YES!Health Strategy — Objective ${objective.id} (page not verified)`,
    };
  if (q.includes("five") || q.includes("objectives"))
    return {
      text: `The strategy is organised around five objectives:\n\n${objectives.map((o) => `${o.id}. **${o.title}** — ${o.description}`).join("\n\n")}\n\nYou can explore each objective in the strategy pages. This demonstration uses prepared summaries, not a connected knowledge base.`,
      reference:
        "Sample source reference · YES!Health Strategy — Strategic objectives (page not verified)",
    };
  if (q.includes("technology") || q.includes("student"))
    return {
      text: "You do not need to be a doctor to contribute to public health. As a technology student, you might explore **Objective 2: Accessible and Inclusive Spaces** and **Objective 4: Talent and Workforce Development**.\n\n- Design accessible health information.\n- Build your data and research skills.\n- Collaborate with health students on a small community-focused project.\n\nTry My Pathway to explore connections with your own skills. These are illustrative ideas, not recruitment opportunities.",
      reference:
        "Sample source reference · YES!Health Strategy — Objectives 2 and 4 (pages not verified)",
    };
  if (q.includes("youth-led") || q.includes("fund")) return createMockReply("objective 5");
  return {
    text: "**YES!Health is about bringing young Africans into the conversation—and the work—of shaping a healthier continent.**\n\nAfrica CDC’s Youth Engagement and Participation in Global Health Strategy covers 2025–2028. It focuses on meaningful participation, inclusive spaces, partnerships, skills and support for youth-led ideas.\n\nYour background can be a starting point: research, technology, communication, community leadership and many other skills matter. Explore the five objectives or discover your pathway.\n\nThis is a prepared demonstration response. I cannot verify current opportunities or provide medical advice; consult the official strategy for authoritative information.",
    reference: "Sample source reference · YES!Health Strategy 2025–2028 (page not verified)",
  };
}
export async function mockGuideReply(question: string, context?: string) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return createMockReply(question, context);
}
