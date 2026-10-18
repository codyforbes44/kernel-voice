import { createFileRoute } from "@tanstack/react-router";
import Pricing from "@/pages/Pricing";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/pricing")({
  component: () => (
    <RouteErrorBoundary routeName="Pricing">
      <Pricing />
    </RouteErrorBoundary>
  ),
});
