import type { Database } from "@/integrations/supabase/types";
import type { SupabaseClient } from "@supabase/supabase-js";
export class GuideError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export async function checkGuideAccess(
  admin: SupabaseClient<Database>,
  request: Request,
  secret: string,
) {
  const { data, error } = await admin
    .from("guide_safety_state")
    .select("status,message")
    .eq("key", "ai_access")
    .maybeSingle();
  if (error) throw new GuideError(503, "The Guide's safety checks are temporarily unavailable.");
  if (data) throw new GuideError(data.status ?? 503, data.message ?? "AI access is paused.");
  const ip = request.headers.get("cf-connecting-ip") ?? "local-preview";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  const bucket = Array.from(new Uint8Array(digest))
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("");
  const result = await admin.rpc("claim_guide_request", { bucket });
  if (result.error)
    throw new GuideError(503, "The Guide's request checks are temporarily unavailable.");
  if (!result.data)
    throw new GuideError(
      429,
      "You've reached the Guide's short-term request limit. Please wait ten minutes before asking again.",
    );
}
export function guardedGatewayFetch(
  admin: SupabaseClient<Database>,
  fetcher: typeof fetch = fetch,
): typeof fetch {
  return async (input, init) => {
    const response = await fetcher(input, init);
    if (response.ok) return response;
    const body = (await response
      .clone()
      .json()
      .catch(() => ({}))) as {
      message?: string;
      error?: { message?: string };
      props?: { retryable?: boolean };
    };
    const message =
      body.error?.message ?? body.message ?? `AI service unavailable (${response.status}).`;
    // Persistent terminal access/configuration state. No automatic retries or probes.
    if ([401, 402, 403, 404].includes(response.status) || body.props?.retryable === false) {
      const saved = await admin.from("guide_safety_state").upsert({
        key: "ai_access",
        status: response.status,
        message,
        updated_at: new Date().toISOString(),
      });
      if (saved.error)
        throw new GuideError(503, "The Guide could not save its paused service status.");
    }
    throw new GuideError(response.status, message);
  };
}
