import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminSettings from "@/pages/admin/Settings";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/settings")({
  head: () => pageHead({ title: "Admin · Settings", description: "Manage Voice by 3BI service settings.", path: "/admin/settings", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Settings">
        <AdminSettings />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
