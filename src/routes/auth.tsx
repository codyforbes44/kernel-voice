import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import Auth from "@/pages/Auth";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/auth")({
  head: () => pageHead({ title: "Sign In - ƷBI", description: "Sign in or create an account to access ƷBI.", path: "/auth", noIndex: true }),
  component: () => (
    <RouteErrorBoundary routeName="Sign In">
      <Auth />
    </RouteErrorBoundary>
  ),
});
