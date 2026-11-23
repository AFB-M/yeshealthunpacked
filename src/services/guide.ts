// Single-session chat uses the streaming /api/guide transport; no mock fallback.
export type GuideMode = "demo" | "live";
export const guideMode: GuideMode = "live";
