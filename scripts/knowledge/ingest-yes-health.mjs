// Operator-only ingestion command. Never imported by a route or the browser.
// Run with bun scripts/knowledge/ingest-yes-health.mjs in a trusted environment.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { supabaseAdmin } from "../../src/integrations/supabase/client.server.ts";
import { EMBEDDING_MODEL } from "../../src/services/embedding-contract.ts";
import { documentId, reusableChunk, embedBatch } from "./ingestion-core.mjs";

const manifest = JSON.parse(await readFile("data/knowledge/yes-health-strategy.json", "utf8"));
const sourceId = documentId(manifest.pdf_sha256);
const statusPath = ".lovable/knowledge-ingestion-status.json";
const checkpoint = JSON.parse(await readFile(statusPath, "utf8").catch(() => "{}"));
// No scheduler exists. Terminal credit/provider blocks persist on disk and are
// never probed on a rerun without explicit operator recovery.
if (checkpoint.blocked && !process.argv.includes("--resume-after-recovery")) {
  throw new Error(checkpoint.error ?? "Ingestion paused; restore service access before resuming");
}
await mkdir(".lovable", { recursive: true });
const stats = { sourceId, chunks: manifest.chunks.length, embedded: 0, reused: 0, failures: 0 };
try {
  // Source registration is performed through the Cloud data tool before this
  // command. Stable identity + (source_id,chunk_index) make concurrent reruns safe.
  const source = await supabaseAdmin
    .from("sources")
    .select("id,verification_status")
    .eq("id", sourceId)
    .single();
  if (source.error) throw new Error("Register the strategy source before ingesting");
  const existing = await supabaseAdmin
    .from("knowledge_chunks")
    .select("chunk_index,metadata,embedding,embedding_model")
    .eq("source_id", sourceId);
  if (existing.error) throw new Error(existing.error.message);
  const byIndex = new Map((existing.data ?? []).map((c) => [c.chunk_index, c]));
  const pending = manifest.chunks.filter((c) => {
    if (createHash("sha256").update(c.content).digest("hex") !== c.metadata.content_sha256)
      throw new Error("Passage checksum mismatch");
    if (reusableChunk(byIndex.get(c.chunk_index), c)) {
      stats.reused++;
      return false;
    }
    return true;
  });
  for (let start = 0; start < pending.length; start += 10) {
    const batch = pending.slice(start, start + 10);
    const vectors = await embedBatch(
      batch.map((c) => c.content),
      process.env["LOVABLE_API_KEY"],
    );
    const rows = batch.map((c, index) => ({
      ...c,
      source_id: sourceId,
      embedding: JSON.stringify(vectors[index]),
      embedding_model: EMBEDDING_MODEL,
      metadata: { ...c.metadata, pdf_sha256: manifest.pdf_sha256 },
    }));
    const result = await supabaseAdmin
      .from("knowledge_chunks")
      .upsert(rows, { onConflict: "source_id,chunk_index" });
    if (result.error) throw new Error(result.error.message);
    stats.embedded += batch.length;
    await writeFile(
      statusPath,
      JSON.stringify({ ...stats, blocked: false, complete: false }, null, 2),
    );
    console.log(`Saved ${stats.embedded} embeddings; ${stats.reused} reused`);
  }
  await writeFile(
    statusPath,
    JSON.stringify({ ...stats, blocked: false, complete: true }, null, 2),
  );
  console.log(JSON.stringify(stats));
} catch (error) {
  stats.failures++;
  const message = error instanceof Error ? error.message : "Ingestion failed";
  await writeFile(
    statusPath,
    JSON.stringify({ ...stats, blocked: true, complete: false, error: message }, null, 2),
  );
  console.error(message);
  process.exitCode = 1;
}
