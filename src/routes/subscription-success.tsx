import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import SubscriptionSuccess from "@/pages/SubscriptionSuccess";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/subscription-success")({
  head: () => pageHead({ title: "Welcome to ƷBI Pro!", description: "Your subscription is now active. Enjoy premium voice features.", path: "/subscription-success", noIndex: true }),
  component: () => (
    <RouteErrorBoundary routeName="Subscription">
      <SubscriptionSuccess />
    </RouteErrorBoundary>
  ),
});
