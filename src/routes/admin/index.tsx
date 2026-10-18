import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminDashboard from "@/pages/admin/Dashboard";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/")({
  head: () => pageHead({ title: "Admin Dashboard", path: "/admin", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Dashboard">
        <AdminDashboard />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
