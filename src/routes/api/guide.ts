import { createFileRoute } from "@tanstack/react-router";
import { handleGroundedGuide } from "@/services/grounded-guide.server";
export const Route = createFileRoute("/api/guide")({
  server: { handlers: { POST: ({ request }) => handleGroundedGuide(request) } },
});
