import { describe, expect, it } from "vitest";
import {
  newPathwayProfile,
  pathwayProfileSchema,
  validatePathway,
  type PathwayOutput,
} from "../services/pathway-contract";
import type { Evidence } from "../services/grounding-contract";
const evidence: Evidence[] = [
  {
    id: "objective-4",
    content: "Training proposed.",
    section_title: "Workforce",
    page_number: "37",
    objective_number: 4,
    source_title: "Strategy",
    source_url: "https://youth.africacdc.org/yeshealth-strategy/",
  },
];
const output: PathwayOutput = {
  supported: true,
  title: "A learning pathway",
  explanation: "An exploratory start.",
  alignments: [
    {
      objective: 4,
      why: "Learning may suit your interests.",
      direction: "The strategy proposes training.",
      evidenceIds: ["objective-4"],
    },
  ],
  contributions: ["Prepare a learning summary."],
  development: [
    { area: "Evidence literacy", why: "Read critically." },
    { area: "Communication", why: "Share clearly." },
  ],
  actions: ["Choose a topic.", "Draft a summary.", "Request feedback."],
  resourceIds: [],
  startingPoint: "Start with a topic and a summary.",
  uncertainty: "",
};
describe("anonymous grounded pathway", () => {
  it("accepts a completely optional profile", () =>
    expect(pathwayProfileSchema.safeParse(newPathwayProfile()).success).toBe(true));
  it("accepts Student alone without inferring a discipline", () =>
    expect(
      pathwayProfileSchema.parse({ ...newPathwayProfile(), roles: ["Student"] }).interests,
    ).toEqual([]));
  it("rejects unknown role values", () =>
    expect(
      pathwayProfileSchema.safeParse({ ...newPathwayProfile(), roles: ["Invented qualification"] })
        .success,
    ).toBe(false));
  it("limits each free-text input to 1500 characters", () =>
    expect(
      pathwayProfileSchema.safeParse({ ...newPathwayProfile(), experience: "x".repeat(1501) })
        .success,
    ).toBe(false));
  it("preserves exact stored page 37 and objective identity", () => {
    const r = validatePathway(output, evidence);
    expect(r.alignments[0]?.objective).toBe(4);
    expect(r.alignments[0]?.citations[0]?.page).toBe("37");
  });
  it("rejects alignment evidence from another objective", () =>
    expect(() =>
      validatePathway(
        {
          ...output,
          alignments: [
            {
              ...output.alignments[0],
              objective: 3,
              why: "Fit",
              direction: "Claim",
              evidenceIds: ["objective-4"],
            },
          ],
        },
        evidence,
      ),
    ).toThrow("matching strategy evidence"));
  it("rejects more than three alignments", () =>
    expect(() =>
      validatePathway(
        {
          ...output,
          alignments: Array.from({ length: 4 }, () => output.alignments[0]).filter(
            (v): v is PathwayOutput["alignments"][number] => Boolean(v),
          ),
        },
        evidence,
      ),
    ).toThrow());
  it("requires three to five next steps", () =>
    expect(() => validatePathway({ ...output, actions: ["Only one."] }, evidence)).toThrow());
  it("requires two to four constructive development areas", () =>
    expect(() => validatePathway({ ...output, development: [] }, evidence)).toThrow());
  it("rejects fabricated resource identifiers", () =>
    expect(() => validatePathway({ ...output, resourceIds: [999] }, evidence)).toThrow(
      "does not exist",
    ));
  it("never promotes an existing unverified sample to a verified resource", () =>
    expect(validatePathway({ ...output, resourceIds: [1] }, evidence).resources).toEqual([]));
  it("rejects generated links in suggested actions", () =>
    expect(() =>
      validatePathway(
        { ...output, actions: ["Visit https://invented.example", "Choose a topic.", "Write."] },
        evidence,
      ),
    ).toThrow("unsupported reference"));
});
