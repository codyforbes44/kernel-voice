import { createFileRoute } from "@tanstack/react-router";
import Privacy from "@/pages/Privacy";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/privacy")({
  component: () => (
    <RouteErrorBoundary routeName="Privacy">
      <Privacy />
    </RouteErrorBoundary>
  ),
});
