import { describe, it, expect, vi } from "vitest";
import { checkGuideAccess, guardedGatewayFetch } from "../services/guide-guard.server";
type Admin = Parameters<typeof checkGuideAccess>[0];
function adminFixture(paused: boolean, allowed: boolean) {
  const upsert = vi.fn(async () => ({ error: null }));
  const rpc = vi.fn(async () => ({ data: allowed, error: null }));
  const client = {
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({
            data: paused ? { status: 403, message: "Provider access denied" } : null,
            error: null,
          }),
        }),
      }),
      upsert,
    }),
    rpc,
  };
  return { client: client as unknown as Admin, upsert, rpc };
}
describe("anonymous Guide safety", () => {
  it("persists a provider denial and performs no retry", async () => {
    const a = adminFixture(false, true);
    const fetcher = vi.fn(async () =>
      Response.json({ message: "Provider access denied" }, { status: 403 }),
    );
    await expect(
      guardedGatewayFetch(a.client, fetcher)("https://ai.gateway.lovable.dev/v1/responses"),
    ).rejects.toMatchObject({ status: 403, message: "Provider access denied" });
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(a.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ key: "ai_access", status: 403, message: "Provider access denied" }),
    );
  });
  it("blocks future entry points from an existing persisted pause", async () => {
    const a = adminFixture(true, true);
    await expect(
      checkGuideAccess(a.client, new Request("http://localhost:8080/api/guide"), "test-secret"),
    ).rejects.toMatchObject({ status: 403 });
    expect(a.rpc).not.toHaveBeenCalled();
  });
  it("denies a claimed request over the rate limit", async () => {
    const a = adminFixture(false, false);
    await expect(
      checkGuideAccess(a.client, new Request("http://localhost:8080/api/guide"), "test-secret"),
    ).rejects.toMatchObject({ status: 429 });
    expect(a.rpc).toHaveBeenCalledWith("claim_guide_request", {
      bucket: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
  });
  it("does not persist transient rate limits as a permanent access denial", async () => {
    const a = adminFixture(false, true);
    const fetcher = vi.fn(async () => Response.json({ message: "Rate limited" }, { status: 429 }));
    await expect(
      guardedGatewayFetch(a.client, fetcher)("https://ai.gateway.lovable.dev/v1/responses"),
    ).rejects.toMatchObject({ status: 429 });
    expect(a.upsert).not.toHaveBeenCalled();
  });
});
