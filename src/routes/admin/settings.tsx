import { createFileRoute } from "@tanstack/react-router";
import AdminSettings from "@/pages/admin/Settings";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/settings")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Settings">
        <AdminSettings />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
