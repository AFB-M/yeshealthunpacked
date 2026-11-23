import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { EMBEDDING_MODEL, orderedEmbeddings } from "./embedding-contract";
import { retrievalKeywords } from "./retrieval-query";
import type { Evidence } from "./grounding-contract";

export function createKnowledgeClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}
export async function searchKnowledge(
  client: ReturnType<typeof createKnowledgeClient>,
  query: string,
  apiKey: string,
  fetcher: typeof fetch,
  signal: AbortSignal,
  topK = 10,
  objective?: number,
) {
  const response = await fetcher("https://ai.gateway.lovable.dev/v1/embeddings", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: EMBEDDING_MODEL, input: query }),
    signal,
  });
  if (!response.ok) throw new Error("The strategy search could not complete.");
  const vector = orderedEmbeddings(await response.json(), 1)[0];
  if (!vector) throw new Error("No search vector returned");
  const { data, error } = await client.rpc("match_knowledge_chunks_hybrid", {
    query_embedding: JSON.stringify(vector),
    query_keywords: retrievalKeywords(query),
    match_count: topK,
    ...(objective ? { filter_objective: objective } : {}),
  });
  if (error) throw new Error(error.message);
  return data ?? [];
}
export async function supplementEvidence(
  client: ReturnType<typeof createKnowledgeClient>,
  question: string,
  base: Evidence[],
) {
  // Completeness expansion resolves the measured policy/actor gaps, without inferred duties.
  const titles: string[] = [];
  if (/medicin|medical|researcher|student|training|mentorship|workforce/i.test(question))
    titles.push("Strategic objective 4: Talent/Workforce Development for Youth");
  if (/organisation|organization|partnership/i.test(question))
    titles.push("Strategic objective 3: Youth-led and Youth-oriented Partnerships");
  if (/funding|financing|grants?/i.test(question))
    titles.push("Strategic objective 5: Financing Youth-led Initiatives");
  if (/policy|decision|leadership|engagement mean/i.test(question))
    titles.push(
      "GUIDING PRINCIPLES",
      "Strategic objective 1: Architectures for Youth Engagement",
      "Strategic objective 2: Accessible and Inclusive Spaces",
    );
  if (
    /institution|architect|coordinat|structures|responsibilit|role|organisation|get involved|contribut/i.test(
      question,
    )
  )
    titles.push(
      "Strategic objective 1: Architectures for Youth Engagement",
      "DRIVERS AND ENABLERS",
      "Chapter 3 — Roles and responsibilities — The Africa CDC",
      "Chapter 3 — Roles and responsibilities — Youth",
      "Chapter 3 — Roles and responsibilities — Africa CDC YAT4H",
    );
  for (const match of question.matchAll(/objective\s*([1-5])/gi)) {
    const number = Number(match[1]);
    const { data, error } = await client
      .from("knowledge_chunks")
      .select("id,content,section_title,page_number,objective_number,source_id")
      .eq("objective_number", number);
    if (error) throw new Error(error.message);
    for (const p of data ?? [])
      if (p.section_title?.startsWith("Strategic objective")) titles.push(p.section_title);
  }
  if (!titles.length) return base;
  const { data, error } = await client
    .from("knowledge_chunks")
    .select("id,content,section_title,page_number,objective_number,source_id")
    .in("section_title", [...new Set(titles)]);
  if (error) throw new Error(error.message);
  const ids = [...new Set((data ?? []).map((p) => p.source_id))];
  const { data: sources, error: sourceError } = await client
    .from("sources")
    .select("id,title,official_url")
    .in("id", ids);
  if (sourceError) throw new Error(sourceError.message);
  const all = new Map(base.map((p) => [p.id, p]));
  for (const p of data ?? []) {
    const source = sources?.find((s) => s.id === p.source_id);
    if (source)
      all.set(p.id, { ...p, source_title: source.title, source_url: source.official_url });
  }
  return [...all.values()].slice(0, 18);
}
