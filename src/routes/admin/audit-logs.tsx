import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminAuditLogs from "@/pages/admin/AuditLogs";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/audit-logs")({
  head: () => pageHead({ title: "Admin · Audit Logs", description: "Manage Voice by 3BI service activity.", path: "/admin/audit-logs", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Audit Logs">
        <AdminAuditLogs />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
