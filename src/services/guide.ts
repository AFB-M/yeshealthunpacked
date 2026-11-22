// AI request service boundary. Until verified documents are ingested and a
// grounded answer step is added, the guide runs in clearly labelled demo mode.
import { mockGuideReply } from "@/services/mock-guide";
export type GuideMode = "demo" | "live";
export const guideMode: GuideMode = "demo";
export const askGuide = (question: string, context?: string) => mockGuideReply(question, context);
