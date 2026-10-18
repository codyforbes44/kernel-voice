import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminDocuments from "@/pages/admin/Documents";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/documents")({
  head: () => pageHead({ title: "Admin · Documents", description: "Manage Voice by 3BI documents.", path: "/admin/documents", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Documents">
        <AdminDocuments />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
