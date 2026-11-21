import { describe, expect, it } from "vitest";
import { objectiveContent, sharedStakeholderRoles } from "@/data/objective-content";
import { objectives, strategyPdf } from "@/data/strategy";

describe("Objective source transparency", () => {
  it("provides independently managed content for all five objectives", () => {
    expect(objectiveContent.map((entry) => entry.id)).toEqual([1, 2, 3, 4, 5]);
    expect(objectiveContent.map((entry) => entry.id)).toEqual(objectives.map((entry) => entry.id));
  });
  for (const id of [1, 2, 3, 4, 5]) {
    it(`stores verified proposals and the correct printed page for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      const actions = entry?.activitiesAndCommitments;
      expect(actions?.status).toBe("verified");
      if (actions?.status !== "verified") throw new Error("Expected verified proposals");
      expect(actions.pages).toEqual([33 + id]);
      expect(actions.sourceUrl).toBe(strategyPdf);
      expect(actions.statements).toHaveLength(id === 3 || id === 5 ? 3 : 5);
    });
    it(`keeps objective stakeholder mapping explanatory for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.stakeholderMapping.kind).toBe("interpretation");
      expect(entry).not.toHaveProperty("stakeholderRoles");
    });
    it(`uses the verified printed source page for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.reference.pages).toEqual([33 + id]);
      expect(entry?.reference.verification).toBe("verified");
      expect(entry?.reference.url).toBe(strategyPdf);
    });
    it(`separates interpretations and participation ideas for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.overview.kind).toBe("strategy");
      expect(entry?.plainLanguage.kind).toBe("interpretation");
      expect(entry?.whyItMatters.kind).toBe("interpretation");
      expect(entry?.participation.kind).toBe("illustrative");
    });
  }
  it("keeps the six official implementation actors shared across objectives", () => {
    expect(sharedStakeholderRoles.scope).toBe("cross-cutting");
    expect(sharedStakeholderRoles.pages).toEqual([43, 44]);
    expect(sharedStakeholderRoles.actors.map((actor) => [actor.name, actor.page])).toEqual([
      ["Africa CDC", 43],
      ["Young people", 43],
      ["Africa CDC Youth Advisory Team for Health (YAT4H)", 43],
      ["African Union Commission", 43],
      ["Member States", 44],
      ["International and local partners", 44],
    ]);
  });
  const proposalChecks = [
    { id: 1, term: "regular recruitment" },
    { id: 2, term: "World Health Assembly (WHA)" },
    { id: 3, term: "Youth in Digital Health Network" },
    { id: 4, term: "Young Professionals Programme" },
    { id: 5, term: "innovation challenges" },
  ];
  for (const check of proposalChecks) {
    it(`includes the supplied official proposal for objective ${check.id}`, () => {
      const actions = objectiveContent.find(
        (entry) => entry.id === check.id,
      )?.activitiesAndCommitments;
      if (actions?.status !== "verified") throw new Error("Expected verified proposals");
      expect(actions.statements.some((statement) => statement.includes(check.term))).toBe(true);
    });
  }
});
