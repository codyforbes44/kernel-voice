import { createFileRoute } from "@tanstack/react-router";
import AdminWidgets from "@/pages/admin/Widgets";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/widgets")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Widgets">
        <AdminWidgets />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
