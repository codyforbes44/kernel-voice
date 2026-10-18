import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import FAQ from "@/pages/FAQ";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/faq")({
  head: () => pageHead({ title: "Pricing FAQ — ƷBI", description: "Answers to common questions about ƷBI plans, billing, features, limits, privacy and data.", path: "/faq" }),
  component: () => (
    <RouteErrorBoundary routeName="FAQ">
      <FAQ />
    </RouteErrorBoundary>
  ),
});
