import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import Terms from "@/pages/Terms";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/terms")({
  head: () => pageHead({ title: "Terms of Service - ƷBI", description: "Read ƷBI's terms of service and usage guidelines.", path: "/terms" }),
  component: () => (
    <RouteErrorBoundary routeName="Terms">
      <Terms />
    </RouteErrorBoundary>
  ),
});
