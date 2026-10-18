import { createFileRoute } from "@tanstack/react-router";
import Terms from "@/pages/Terms";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/terms")({
  component: () => (
    <RouteErrorBoundary routeName="Terms">
      <Terms />
    </RouteErrorBoundary>
  ),
});
