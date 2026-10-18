import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/pages/LandingPage";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/")({
  component: () => (
    <RouteErrorBoundary routeName="Home">
      <LandingPage />
    </RouteErrorBoundary>
  ),
});
