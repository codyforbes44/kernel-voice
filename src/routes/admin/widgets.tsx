import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminWidgets from "@/pages/admin/Widgets";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/widgets")({
  head: () => pageHead({ title: "Admin · Widgets", description: "Manage Voice by 3BI website widgets.", path: "/admin/widgets", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Widgets">
        <AdminWidgets />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
