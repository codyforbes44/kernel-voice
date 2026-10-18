import { createFileRoute } from "@tanstack/react-router";
import AdminDocuments from "@/pages/admin/Documents";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/documents")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Documents">
        <AdminDocuments />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
