import { createFileRoute } from "@tanstack/react-router";
import FAQ from "@/pages/FAQ";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/faq")({
  component: () => (
    <RouteErrorBoundary routeName="FAQ">
      <FAQ />
    </RouteErrorBoundary>
  ),
});
