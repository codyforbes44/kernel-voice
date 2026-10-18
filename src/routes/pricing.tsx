import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import Pricing from "@/pages/Pricing";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/pricing")({
  head: () => pageHead({ title: "Pricing — ƷBI", description: "Free, Personal, Builder and Team plans. Start free, upgrade when you outgrow it.", path: "/pricing" }),
  component: () => (
    <RouteErrorBoundary routeName="Pricing">
      <Pricing />
    </RouteErrorBoundary>
  ),
});
