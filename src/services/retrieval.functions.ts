import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { EMBEDDING_MODEL, orderedEmbeddings } from "./embedding-contract";
import { retrievalKeywords } from "./retrieval-query";

// Must match the knowledge_chunks.embedding column (3072 dims).
export { EMBEDDING_MODEL } from "./embedding-contract";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

/** Reports whether any verified, embedded knowledge exists. Drives demo vs live mode. */
export const getKnowledgeStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { count, error } = await publicClient()
    .from("knowledge_chunks")
    .select("id", { count: "exact", head: true })
    .not("embedding", "is", null);
  if (error) return { ready: false, chunks: 0 };
  return { ready: (count ?? 0) > 0, chunks: count ?? 0 };
});

/** Embeds the original question; hybrid ranking uses search-only vocabulary. */
export const retrieveChunks = createServerFn({ method: "POST" })
  .inputValidator((i: { query: string; topK?: number; objective?: number }) => ({
    query: String(i.query).slice(0, 2000),
    topK: Math.min(Math.max(i.topK ?? 5, 1), 20),
    objective: i.objective,
  }))
  .handler(async ({ data }) => {
    const res = await fetch("https://ai.gateway.lovable.dev/v1/embeddings", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env["LOVABLE_API_KEY"]}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model: EMBEDDING_MODEL, input: data.query }),
    });
    if (!res.ok) {
      const errorBody = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: { message?: string };
      };
      throw new Error(
        errorBody.error?.message ?? errorBody.message ?? `Embedding failed (${res.status})`,
      );
    }
    const embedding = orderedEmbeddings(await res.json(), 1)[0];
    if (!embedding) throw new Error("No embedding returned");
    const { data: rows, error } = await publicClient().rpc("match_knowledge_chunks_hybrid", {
      query_embedding: JSON.stringify(embedding),
      query_keywords: retrievalKeywords(data.query),
      match_count: data.topK,
      ...(data.objective ? { filter_objective: data.objective } : {}),
    });
    if (error) throw new Error(error.message);
    return rows ?? [];
  });
