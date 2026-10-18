import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminUsers from "@/pages/admin/Users";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/users")({
  head: () => pageHead({ title: "Admin · Users", path: "/admin/users", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Users">
        <AdminUsers />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
