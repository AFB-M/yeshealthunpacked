import { describe, expect, it } from "vitest";
import { objectiveContent } from "@/data/objective-content";
import { objectives, strategyPdf } from "@/data/strategy";

describe("Objective source transparency", () => {
  it("provides independently managed content for all five objectives", () => {
    expect(objectiveContent.map((entry) => entry.id)).toEqual([1, 2, 3, 4, 5]);
    expect(objectiveContent.map((entry) => entry.id)).toEqual(objectives.map((entry) => entry.id));
  });
  for (const id of [1, 2, 3, 4, 5]) {
    it(`keeps unverified official activities for objective ${id} out of official statements`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.activitiesAndCommitments.status).toBe("unverified");
      expect(entry?.activitiesAndCommitments).not.toHaveProperty("statements");
    });
    it(`does not assign unverified stakeholder responsibilities for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.stakeholderRoles.status).toBe("unverified");
      expect(entry?.stakeholderRoles).not.toHaveProperty("statements");
    });
    it(`does not fabricate source pages for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.reference.pages).toBeNull();
      expect(entry?.reference.verification).toBe("unverified");
      expect(entry?.reference.url).toBe(strategyPdf);
    });
    it(`separates interpretations and participation ideas for objective ${id}`, () => {
      const entry = objectiveContent.find((item) => item.id === id);
      expect(entry?.overview.kind).toBe("interpretation");
      expect(entry?.plainLanguage.kind).toBe("interpretation");
      expect(entry?.whyItMatters.kind).toBe("interpretation");
      expect(entry?.participation.kind).toBe("illustrative");
    });
  }
});
