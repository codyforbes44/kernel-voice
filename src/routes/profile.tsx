import { createFileRoute } from "@tanstack/react-router";
import Profile from "@/pages/Profile";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/profile")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Profile">
        <Profile />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
