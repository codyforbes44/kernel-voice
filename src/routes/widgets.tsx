import { createFileRoute } from "@tanstack/react-router";
import WidgetsRedirect from "@/pages/WidgetsRedirect";

export const Route = createFileRoute("/widgets")({
  component: WidgetsRedirect,
});
