# Reviewed YES!Health ingestion

This directory contains operator tools, not published endpoints. Nothing here is
imported into an application route. The attached PDF lives in private Cloud
storage; source text, reviewed passages and retrieval evidence live under
`data/knowledge/` for auditability.

## Repeat the completed ingestion

In the trusted project environment, with runtime credentials supplied by the
platform (never copied into source):

```sh
bun scripts/knowledge/ingest-yes-health.mjs
```

The existing source has a deterministic UUID derived from the PDF SHA-256.
Source registration and objective publication were performed with the Cloud
data tool, not during site visits. The command requires that registered source.
It uses the existing unique source/index key, validates stored checksums and
vectors, and skips every unchanged embedded passage. A successful rerun was
executed and reused all 75 embeddings without new gateway calls.

The disk checkpoint `.lovable/knowledge-ingestion-status.json` pauses failed
work across command/process restarts. Resolve the recorded failure first. Only
after service access/configuration is restored, start a fresh operator run with
`--resume-after-recovery`. There are no background or scheduled retries.

## Reproduce the reviewed manifest

The original parser output (first 50 pages) and local raw/layout text (all 54
pages) are retained under `data/knowledge/`. With Python and BeautifulSoup:

```sh
python3 scripts/knowledge/build-yes-health-manifest.py /path/to/EN_YES-Health.pdf
```

All 75 passage checksums were reproduced exactly. The extraction script is
specific to this reviewed English edition; it is not an automatic approval of
another PDF. Review changes before rerunning ingestion. Do not reorder/reduce
the manifest casually: the current version has stable source/index identities
and the importer deliberately does not delete old rows.

## Verification

```sh
bun test scripts/knowledge/ingestion.test.mjs
bunx vitest run src/test/platform-logic.test.ts src/test/objective-content.test.ts src/test/app-routing.test.tsx
```

`data/knowledge/ingestion-report.md` includes the original unfiltered top-five
passages for all ten questions, plus the institutionalisation diagnostic.
These were obtained by calling the application's actual `retrieveChunks`
server function from the running browser, not by a local cosine approximation.
The saved original result objects have null source URLs because the official
reference page was confirmed and added immediately after those original calls.
The source now has its verified official URL.

The Guide intentionally remains demo-only. Known ranking weaknesses must be
addressed in a separately authorised grounded-answer phase, not hidden by
claiming every returned passage is sufficient evidence.

## Retrieval-only evaluation

```sh
bun scripts/knowledge/evaluate-retrieval.mjs before
bun scripts/knowledge/evaluate-retrieval.mjs after
bun test scripts/knowledge/retrieval.test.mjs
```

The baseline uses the original semantic RPC; the comparison uses the hybrid
RPC and identical query vectors cached in `/tmp`. Only 15 question embeddings
are generated for a fresh comparison; no PDF re-ingestion or document-vector
updates occur. The evaluation checkpoint blocks failed runs until an operator
restores access and explicitly clears the pause. No automatic probes run.
`data/knowledge/retrieval-quality-report.md` contains all before/after passages,
printed references, assessments and the remaining grounded-answer limitations.