import { createFileRoute } from "@tanstack/react-router";
import AdminDashboard from "@/pages/admin/Dashboard";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Dashboard">
        <AdminDashboard />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
