import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { validEmbedding, orderedEmbeddings } from "../../src/services/embedding-contract.ts";
import { documentId, reusableChunk, embedBatch } from "./ingestion-core.mjs";

const manifest = JSON.parse(readFileSync("data/knowledge/yes-health-strategy.json", "utf8"));
const vector = Array(3072).fill(0.01);
test("every vector has exactly 3,072 finite dimensions", () => {
  expect(validEmbedding(vector)).toBe(true);
  expect(validEmbedding(vector.slice(1))).toBe(false);
  expect(validEmbedding([...vector.slice(1), NaN])).toBe(false);
});
test("provider batch indices preserve passage alignment", () => {
  const second = vector.map((n) => n * 2);
  expect(
    orderedEmbeddings(
      {
        data: [
          { index: 1, embedding: second },
          { index: 0, embedding: vector },
        ],
      },
      2,
    ),
  ).toEqual([vector, second]);
  expect(() => orderedEmbeddings({ data: [{ index: 0, embedding: vector }] }, 2)).toThrow();
});
test("reruns retain source identity and skip matching embedded passages", () => {
  expect(documentId(manifest.pdf_sha256)).toBe(documentId(manifest.pdf_sha256));
  expect(documentId("other")).not.toBe(documentId(manifest.pdf_sha256));
  const c = manifest.chunks[0];
  expect(
    reusableChunk(
      {
        metadata: c.metadata,
        embedding: JSON.stringify(vector),
        embedding_model: "google/gemini-embedding-2",
      },
      c,
    ),
  ).toBe(true);
  expect(
    reusableChunk(
      {
        metadata: { content_sha256: "different" },
        embedding: JSON.stringify(vector),
        embedding_model: "google/gemini-embedding-2",
      },
      c,
    ),
  ).toBe(false);
});
test("all five official objectives keep printed references 34–38", () => {
  const objectives = manifest.chunks.filter(
    (c) => c.metadata.kind === "objective_intent_and_actions",
  );
  expect(objectives.map((c) => [c.objective_number, c.page_number])).toEqual([
    [1, "34"],
    [2, "35"],
    [3, "36"],
    [4, "37"],
    [5, "38"],
  ]);
});
test("unnumbered annex continuations never invent printed pages", () => {
  const annex = manifest.chunks.filter((c) => c.metadata.physical_pages[0] >= 52);
  expect(annex).toHaveLength(5);
  for (const c of annex) expect(c.metadata.printed_pages).toEqual([]);
});
test("terminal denials are not retried", async () => {
  let calls = 0;
  await expect(
    embedBatch(["text"], "test-key", async () => {
      calls++;
      return Response.json({ message: "Access denied" }, { status: 403 });
    }),
  ).rejects.toThrow("Access denied");
  expect(calls).toBe(1);
});
test("transient failures wait before a bounded retry", async () => {
  let calls = 0;
  const waits = [];
  await embedBatch(
    ["text"],
    "test-key",
    async () => {
      calls++;
      return calls === 1
        ? Response.json({ message: "Slow down" }, { status: 429, headers: { "Retry-After": "2" } })
        : Response.json({ data: [{ index: 0, embedding: vector }] });
    },
    async (ms) => {
      waits.push(ms);
    },
  );
  expect(calls).toBe(2);
  expect(waits[0]).toBeGreaterThanOrEqual(2000);
});
