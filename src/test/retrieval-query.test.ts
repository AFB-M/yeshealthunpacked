import { describe, expect, it } from "vitest";
import { retrievalKeywords } from "../services/retrieval-query";
import { guideMode } from "../services/guide";

describe("targeted retrieval vocabulary", () => {
  it("bridges structures to the existing page-34 architecture wording", () => {
    expect(
      retrievalKeywords(
        "What structures will coordinate youth participation within Africa CDC?",
      ).split(" "),
    ).toEqual(["structures", "coordinate", "architecture", "mainstream", "institutionalise"]);
  });
  it("links the full advisory-team name to the documented YAT4H acronym", () => {
    expect(
      retrievalKeywords("What is the role of the Youth Advisory Team for Health?").split(" "),
    ).toContain("yat4h");
  });
  it("does not route workforce queries into institutional architecture", () => {
    expect(
      retrievalKeywords("What approaches are proposed for youth workforce development?").split(" "),
    ).toEqual(["approaches", "workforce", "development"]);
  });
  it("preserves the five-objective request and both policy decision terms", () => {
    expect(retrievalKeywords("What are the five strategic objectives of YES!Health?")).toBe(
      "five strategic objectives",
    );
    expect(
      retrievalKeywords("How can young people participate in health policy decision-making?"),
    ).toBe("policy decision making");
  });
  it("activates the explicitly authorised grounded Guide after evaluation", () => {
    expect(guideMode).toBe("live");
  });
});
