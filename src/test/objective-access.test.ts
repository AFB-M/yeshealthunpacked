import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  "drizzle/migrations/0004_restrict_objectives_to_verified_sources.sql",
  "utf8",
).replace(/\s+/g, " ");

describe("public objective access policy", () => {
  it("requires a matching verified source rather than unrestricted public reads", () => {
    expect(migration).toContain(
      'ALTER POLICY "Objectives are public" ON public.strategic_objectives',
    );
    expect(migration).toContain("TO anon, authenticated USING ( EXISTS (");
    expect(migration).toContain("s.id = strategic_objectives.source_id");
    expect(migration).toContain(
      "AND s.verification_status = 'verified'::public.verification_status",
    );
    expect(migration).not.toMatch(/USING\s*\(\s*true\s*\)/i);
  });
});
