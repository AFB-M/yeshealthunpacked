import { createHash } from "node:crypto";
import {
  EMBEDDING_MODEL,
  validEmbedding,
  orderedEmbeddings,
} from "../../src/services/embedding-contract.ts";

export function documentId(hash) {
  const h = createHash("sha256").update(`yes-health:${hash}`).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

export function reusableChunk(existing, chunk) {
  return (
    existing?.metadata?.content_sha256 === chunk.metadata.content_sha256 &&
    existing?.embedding_model === EMBEDDING_MODEL &&
    validEmbedding(
      typeof existing?.embedding === "string"
        ? JSON.parse(existing.embedding)
        : existing?.embedding,
    )
  );
}

export async function embedBatch(
  input,
  apiKey,
  fetcher = fetch,
  wait = (ms) => new Promise((r) => setTimeout(r, ms)),
) {
  if (!apiKey) throw new Error("Embedding service is not configured");
  // UTF-8 bytes bound the byte-tokenizer worst case; this is a conservative
  // preflight, not a character-to-token estimate. Reviewed passages are <8KB.
  if (
    !input.length ||
    input.length > 100 ||
    input.some((t) => !t.trim() || Buffer.byteLength(t) > 8192)
  ) {
    throw new Error("Invalid embedding batch or oversized passage");
  }
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetcher("https://ai.gateway.lovable.dev/v1/embeddings", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: EMBEDDING_MODEL, input }),
    });
    if (res.ok) return orderedEmbeddings(await res.json(), input.length);
    const body = await res.json().catch(() => ({}));
    const message =
      body.error?.message ?? body.message ?? `Embedding service failed (${res.status})`;
    if (
      (res.status !== 429 && res.status < 500) ||
      attempt === 3 ||
      body.props?.retryable === false ||
      body.error?.props?.retryable === false
    ) {
      throw new Error(message);
    }
    const retryAfter = Number(res.headers.get("Retry-After"));
    await wait((retryAfter > 0 ? retryAfter * 1000 : 2000 * 2 ** attempt) + Math.random() * 500);
  }
  throw new Error("Embedding service attempts exhausted");
}
