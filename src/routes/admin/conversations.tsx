import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminConversations from "@/pages/admin/Conversations";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/conversations")({
  head: () => pageHead({ title: "Admin · Conversations", description: "Manage Voice by 3BI conversations.", path: "/admin/conversations", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Conversations">
        <AdminConversations />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
