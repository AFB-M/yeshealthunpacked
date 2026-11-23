import { createFileRoute } from "@tanstack/react-router";
import { handlePathway } from "@/services/pathway.server";
export const Route = createFileRoute("/api/pathway")({
  server: { handlers: { POST: ({ request }) => handlePathway(request) } },
});
