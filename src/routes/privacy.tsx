import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import Privacy from "@/pages/Privacy";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead({ title: "Privacy Policy - ƷBI", description: "Learn how ƷBI protects your privacy and handles your data.", path: "/privacy" }),
  component: () => (
    <RouteErrorBoundary routeName="Privacy">
      <Privacy />
    </RouteErrorBoundary>
  ),
});
