<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application structure

- Use TanStack file routes and keep shared navigation in the root layout; the explore parent renders an Outlet so objective pages mount correctly.
- Keep replaceable strategy, opportunity and pathway matching data in browser-safe data modules; mock guide responses live in a separate service to allow future integration without rewriting the UI.
- Knowledge base lives in Cloud (sources, knowledge_chunks, strategic_objectives, private source-documents bucket); visitors read only verified rows and writes are server-only. Retrieval uses a shared server-only helper and createServerFn; the explicitly authorised Guide uses an anonymous same-origin streaming route with rate limits and persistent access pauses. Pathway stays in browser storage; chat is session-only.
- Compose chat using installed AI Elements conversation, message, prompt input and shimmer primitives; align local button sizes with their contracts.
- Resolve static objective content from route params in the component and head; never send UI icons or components through serializable loader data.
- Manage verified detail-page intent, proposals and printed references in the central objective-content module, separate from discovery and matching data; keep shared cross-cutting responsibilities separate from explanatory objective mappings and participation suggestions so new duties are not inferred.
- Keep reviewed ingestion manifests outside the browser graph and ingest only with operator commands; stable document IDs, passage checksums and existing unique chunk indices prevent duplicates and unnecessary embedding charges.
- Preserve physical PDF pages separately from visible printed labels, including unnumbered annex continuations, so citations never silently fabricate page numbers.
- Rank verified evidence with semantic/keyword reciprocal-rank fusion; keep search vocabulary separate from original text and metadata, preserve strict explicit filters, and compare changes using identical cached query vectors before publishing evaluation claims.
- Generate structured grounded answers on the server and validate evidence IDs before releasing prose; construct citations exclusively from stored references, expand measured policy/actor coverage, and separate factual, personal-navigation and comparison output so factual requests never acquire unsolicited action plans.
- Generate anonymous pathways through the shared structured AI provider and verified retrieval, validate objective-specific evidence, and keep profiles/results in browser session storage only; sample directory entries cannot become verified recommendations.
