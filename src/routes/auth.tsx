import { createFileRoute } from "@tanstack/react-router";
import Auth from "@/pages/Auth";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/auth")({
  component: () => (
    <RouteErrorBoundary routeName="Sign In">
      <Auth />
    </RouteErrorBoundary>
  ),
});
