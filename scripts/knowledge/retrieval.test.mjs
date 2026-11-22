import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
const before = JSON.parse(readFileSync("data/knowledge/retrieval-before.json", "utf8")).results;
const after = JSON.parse(readFileSync("data/knowledge/retrieval-after.json", "utf8")).results;
const browser = JSON.parse(readFileSync("data/knowledge/retrieval-browser-verified.json", "utf8"));
const filters = JSON.parse(readFileSync("data/knowledge/retrieval-filter-checks.json", "utf8"));

test("all ten original and five focused questions compare the same live passage rankings", () => {
  expect(after).toHaveLength(15);
  expect(after.map((r) => r.question)).toEqual(before.map((r) => r.question));
  expect(browser.map((r) => r.passages.map((p) => p.id))).toEqual(
    after.map((r) => r.passages.map((p) => p.id)),
  );
});
test("institutional structures recover printed page 34 without an objective filter", () => {
  expect(before[1].passages.some((p) => p.page_number === "34")).toBe(false);
  expect(after[1].passages[1].page_number).toBe("34");
  for (const index of [10, 11, 14]) expect(after[index].passages[1].page_number).toBe("34");
});
test("cover and contents no longer consume evidence slots", () => {
  expect(
    before.flatMap((r) => r.passages).filter((p) => p.section_title === "Contents").length,
  ).toBeGreaterThan(0);
  expect(
    after
      .flatMap((r) => r.passages)
      .filter((p) =>
        ["Contents", "Youth Engagement and Participation in Global Health Strategy"].includes(
          p.section_title,
        ),
      ),
  ).toHaveLength(0);
});
test("explicit objective filters never assign cross-cutting roles inferred duties", () => {
  const one = filters.find((r) => r.name === "objective 1 strict");
  expect(one.passages.map((p) => [p.objective_number, p.page_number])).toEqual([
    [1, "34"],
    [1, "49"],
  ]);
  expect(filters.find((r) => r.name === "nonexistent source").passages).toEqual([]);
  expect(filters.find((r) => r.name === "nonmatching type").passages).toEqual([]);
});
test("the remaining focused policy gap is explicit rather than hidden", () => {
  expect(after[13].passages.some((p) => p.page_number === "34")).toBe(false);
  expect(after[13].passages[0].section_title).toBe(
    "Young Africans leading advocacy, activism, and policy:",
  );
});
