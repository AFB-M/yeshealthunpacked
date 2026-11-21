import { describe, it, expect } from "vitest";
import {
  emptyProfile,
  matchObjectives,
  filterOpportunities,
  countries,
  objectives,
  parseProfile,
  opportunities,
} from "@/data/strategy";
import { createMockReply } from "@/services/mock-guide";
describe("Pathway and prototype rules", () => {
  it("allows a pathway without personal information", () => {
    expect(matchObjectives(emptyProfile)).toHaveLength(3);
    expect(matchObjectives(emptyProfile).map((o) => o.id)).toEqual([1, 2, 3]);
  });
  it("matches technology skills to inclusive spaces", () => {
    expect(
      matchObjectives({
        ...emptyProfile,
        background: ["Technology professional"],
        skills: ["Programming", "Design"],
      })[0]?.id,
    ).toBe(2);
  });
  it("matches research and workforce interests to objective four", () => {
    expect(
      matchObjectives({
        ...emptyProfile,
        background: ["Researcher"],
        skills: ["Research", "Data analysis"],
        interests: ["Workforce development"],
      })[0]?.id,
    ).toBe(4);
  });
  it("covers African countries beyond Nigeria", () => {
    expect(countries).toContain("Nigeria");
    expect(countries).toContain("Kenya");
    expect(countries).toContain("South Africa");
    expect(countries).toContain("Algeria");
    expect(countries.length).toBeGreaterThanOrEqual(54);
  });
  it("provides all five objectives", () => {
    expect(objectives.map((o) => o.id)).toEqual([1, 2, 3, 4, 5]);
  });
  it("filters resources by search and category", () => {
    expect(filterOpportunities("learning", "Training").map((o) => o.id)).toEqual([1]);
    expect(filterOpportunities("no-such-resource", "All")).toEqual([]);
  });
  it("does not publish fake application links", () => {
    expect(
      opportunities
        .filter((o) => o.category === "Funding" || o.category === "Mentorship")
        .every((o) => o.url === null),
    ).toBe(true);
  });
  it("rejects malformed saved responses", () => {
    expect(parseProfile('{"country":"Nigeria"}')).toBeNull();
    expect(parseProfile(JSON.stringify(emptyProfile))).toEqual(emptyProfile);
  });
  it("preserves objective context in prepared responses", () => {
    const reply = createMockReply(
      "How could I contribute?",
      "I'm exploring Objective 4: Talent and Workforce Development.",
    );
    expect(reply.text).toContain("Talent and Workforce Development");
    expect(reply.reference).toContain("page not verified");
  });
});
