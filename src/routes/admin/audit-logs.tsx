import { createFileRoute } from "@tanstack/react-router";
import AdminAuditLogs from "@/pages/admin/AuditLogs";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/audit-logs")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Audit Logs">
        <AdminAuditLogs />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
