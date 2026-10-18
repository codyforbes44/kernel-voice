import { createFileRoute } from "@tanstack/react-router";
import SubscriptionSuccess from "@/pages/SubscriptionSuccess";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/subscription-success")({
  component: () => (
    <RouteErrorBoundary routeName="Subscription">
      <SubscriptionSuccess />
    </RouteErrorBoundary>
  ),
});
