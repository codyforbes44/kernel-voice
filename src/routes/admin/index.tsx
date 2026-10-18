import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminDashboard from "@/pages/admin/Dashboard";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/")({
  head: () => pageHead({ title: "Admin Dashboard", description: "Manage Voice by 3BI users and service activity.", path: "/admin", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Dashboard">
        <AdminDashboard />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
