// Operator-only comparison. Query vectors stay in /tmp; no document embeddings are written.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { embedBatch } from "./ingestion-core.mjs";
import { retrievalKeywords } from "../../src/services/retrieval-query.ts";

const phase = process.argv[2];
if (!["before", "after"].includes(phase)) throw new Error("Use before or after");
const cachePath = "/tmp/yes-health-retrieval-query-vectors.json";
const checkpointPath = ".lovable/retrieval-evaluation-paused.json";
if (existsSync(checkpointPath))
  throw new Error(
    "Evaluation paused; restore access and explicitly clear the pause before a fresh run.",
  );
const original = JSON.parse(readFileSync("data/knowledge/retrieval-results.json", "utf8"));
const questions = [
  ...original.map((r) => r.question),
  "How does Africa CDC plan to institutionalise youth engagement?",
  "What structures will coordinate youth participation within Africa CDC?",
  "What role does YAT4H play in youth engagement?",
  "How can young people participate in health policy decision-making?",
  "Which parts of Africa CDC are expected to coordinate youth engagement?",
];
const base = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY;
if (!base || !key) throw new Error("Public knowledge access is not configured");
async function rpc(name, body) {
  const response = await fetch(`${base}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message ?? `Search failed (${response.status})`);
  return result;
}
let vectors;
if (phase === "before") {
  try {
    vectors = await embedBatch(questions, process.env.LOVABLE_API_KEY);
  } catch (error) {
    writeFileSync(
      checkpointPath,
      JSON.stringify({ paused: true, message: error.message, at: new Date().toISOString() }),
    );
    throw error;
  }
  writeFileSync(cachePath, JSON.stringify({ questions, vectors }));
} else {
  const cache = JSON.parse(readFileSync(cachePath, "utf8"));
  if (JSON.stringify(cache.questions) !== JSON.stringify(questions))
    throw new Error("Query cache differs; do not compare different questions");
  vectors = cache.vectors;
}
const results = [];
for (const [i, question] of questions.entries()) {
  const query_embedding = JSON.stringify(vectors[i]);
  const passages = await rpc(
    phase === "before" ? "match_knowledge_chunks" : "match_knowledge_chunks_hybrid",
    {
      query_embedding,
      match_count: 5,
      ...(phase === "after" ? { query_keywords: retrievalKeywords(question) } : {}),
    },
  );
  results.push({ question, passages });
  console.log(question, passages.map((p) => `${p.page_number}: ${p.section_title}`).join(" | "));
}
writeFileSync(
  `data/knowledge/retrieval-${phase}.json`,
  JSON.stringify(
    {
      phase,
      evaluated_at: new Date().toISOString(),
      query_vectors_reused: phase === "after",
      results,
    },
    null,
    2,
  ) + "\n",
);
