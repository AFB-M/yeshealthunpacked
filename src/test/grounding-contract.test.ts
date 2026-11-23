import { describe, it, expect } from "vitest";
import {
  validateAnswer,
  insufficientEvidence,
  needsCurrentInformation,
  redactPersonalInfo,
  type Evidence,
  type GroundedAnswer,
} from "../services/grounding-contract";
const passage: Evidence = {
  id: "verified-4",
  content: "Training and mentorship are proposed.",
  section_title: "Objective 4",
  page_number: "37",
  objective_number: 4,
  source_title: "YES!Health Strategy 2025–2028",
  source_url: "https://youth.africacdc.org/yeshealth-strategy/",
};
const answer: GroundedAnswer = {
  supported: true,
  statements: [{ text: "The strategy proposes training.", evidenceIds: ["verified-4"] }],
  responseMode: "informational",
  navigation: { fit: "", contributions: [], recommendation: "", actions: [], uncertainty: "" },
  clarification: "",
};
describe("source-grounded answer boundaries", () => {
  it("attributes substantive claims to the exact stored printed page", () => {
    const r = validateAnswer(answer, [passage]);
    expect(r.citations[0]?.page).toBe("37");
    expect(r.text).toContain("[1]");
  });
  it("declines unknown citation IDs", () =>
    expect(
      validateAnswer({ ...answer, statements: [{ text: "Claim", evidenceIds: ["invented"] }] }, [
        passage,
      ]).text,
    ).toBe(insufficientEvidence));
  it("declines official statements without attribution", () =>
    expect(
      validateAnswer({ ...answer, statements: [{ text: "Claim", evidenceIds: [] }] }, [passage])
        .text,
    ).toBe(insufficientEvidence));
  it("does not permit generated page references", () =>
    expect(
      validateAnswer(
        { ...answer, statements: [{ text: "Training, p. 999", evidenceIds: ["verified-4"] }] },
        [passage],
      ).text,
    ).toBe(insufficientEvidence));
  it("declines irrelevant evidence rather than forcing an answer", () =>
    expect(validateAnswer({ ...answer, supported: false }, [passage]).text).toBe(
      insufficientEvidence,
    ));
  it("preserves unnumbered annex labels instead of inventing printed pages", () =>
    expect(
      validateAnswer(answer, [
        { ...passage, page_number: "Annex 1 (unnumbered continuation; PDF page 53)" },
      ]).citations[0]?.page,
    ).toBe("Annex 1 (unnumbered continuation; PDF page 53)"));
  it("identifies currently open fellowships as requiring current information", () => {
    expect(
      needsCurrentInformation(
        "Can you give me the names of currently open Africa CDC fellowships?",
      ),
    ).toBe(true);
    expect(
      needsCurrentInformation("Does the strategy guarantee grants to every young person?"),
    ).toBe(false);
  });
  it("removes contact details before model processing", () =>
    expect(
      redactPersonalInfo("I study medicine. Contact me at test@example.org or +234 800 123 4567"),
    ).toBe("I study medicine. Contact me at [email removed] or [phone removed]"));
  it("keeps action plans out of informational responses", () => {
    const result = validateAnswer(
      { ...answer, navigation: { ...answer.navigation, actions: ["Draft a plan."] } },
      [passage],
    );
    expect(result.text).not.toContain("Draft a plan.");
  });
  it("separates personal interpretation and limits suggested actions to five", () => {
    const result = validateAnswer(
      {
        ...answer,
        responseMode: "personal",
        navigation: {
          ...answer.navigation,
          fit: "Objective 4 may suit your learning goals.",
          contributions: ["A student's perspective."],
          actions: [
            "Choose an issue.",
            "Read an evidence summary.",
            "Draft a message.",
            "Ask for feedback.",
            "Revise it.",
            "Extra action.",
          ],
        },
      },
      [passage],
    );
    expect(result.text).toContain("**Where you fit — interpretation**");
    expect(result.text).toContain("5. Revise it.");
    expect(result.text).not.toContain("Extra action.");
    expect(result.citations[0]?.page).toBe("37");
  });
  it("allows a comparison recommendation without a forced action plan", () => {
    const result = validateAnswer(
      {
        ...answer,
        responseMode: "comparison",
        navigation: {
          ...answer.navigation,
          recommendation: "Start with Objective 4 for research learning.",
          actions: ["Unrequested plan."],
        },
      },
      [passage],
    );
    expect(result.text).toContain("Start with Objective 4 for research learning.");
    expect(result.text).not.toContain("Unrequested plan.");
  });
  it("does not add blanket caveats to ordinary suggested actions", () => {
    const result = validateAnswer(
      {
        ...answer,
        responseMode: "personal",
        navigation: { ...answer.navigation, actions: ["Draft a one-page learning plan."] },
      },
      [passage],
    );
    expect(result.text).not.toContain("guaranteed opportunities or official commitments");
  });
  it("retains contextual uncertainty when programme access is unknown", () => {
    const result = validateAnswer(
      {
        ...answer,
        responseMode: "personal",
        navigation: {
          ...answer.navigation,
          uncertainty: "The strategy does not confirm Nigerian recruitment is open.",
        },
      },
      [passage],
    );
    expect(result.text).toContain("The strategy does not confirm Nigerian recruitment is open.");
  });
  it("rejects invented references in personal actions as well as official statements", () => {
    const result = validateAnswer(
      {
        ...answer,
        responseMode: "personal",
        navigation: {
          ...answer.navigation,
          actions: ["Apply at https://invented.example/grants [99]."],
        },
      },
      [passage],
    );
    expect(result.text).toBe(insufficientEvidence);
    expect(result.citations).toEqual([]);
  });
});
