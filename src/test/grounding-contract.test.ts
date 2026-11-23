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
  suggestions: [],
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
  it("labels practical suggestions separately from official statements", () =>
    expect(
      validateAnswer({ ...answer, suggestions: ["Explore mentorship."] }, [passage]).text,
    ).toContain("**What this could mean for you**"));
});
