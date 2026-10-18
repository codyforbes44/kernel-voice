import { createFileRoute } from "@tanstack/react-router";
import AdminUsers from "@/pages/admin/Users";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/users")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Users">
        <AdminUsers />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
