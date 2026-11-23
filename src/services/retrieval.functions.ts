import { createServerFn } from "@tanstack/react-start";
import { createKnowledgeClient, searchKnowledge } from "./knowledge.server";
import { checkGuideAccess, guardedGatewayFetch } from "./guide-guard.server";
import { getRequest } from "@tanstack/react-start/server";

// Must match the knowledge_chunks.embedding column (3072 dims).
export { EMBEDDING_MODEL } from "./embedding-contract";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const url = process.env["SUPABASE_URL"];
  if (!key || !url) throw new Error("Strategy knowledge access is not configured.");
  return createKnowledgeClient(url, key);
}

/** Reports available verified knowledge; does not activate the Guide. */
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
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) throw new Error("Strategy search is not configured.");
    if (!data.query.trim()) throw new Error("Please enter a question.");
    const request = getRequest();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await checkGuideAccess(supabaseAdmin, request, apiKey);
    return searchKnowledge(
      publicClient(),
      data.query,
      apiKey,
      guardedGatewayFetch(supabaseAdmin),
      request.signal,
      data.topK,
      data.objective,
    );
  });
