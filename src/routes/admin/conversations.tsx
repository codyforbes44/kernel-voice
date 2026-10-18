import { createFileRoute } from "@tanstack/react-router";
import AdminConversations from "@/pages/admin/Conversations";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/conversations")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Admin Conversations">
        <AdminConversations />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
