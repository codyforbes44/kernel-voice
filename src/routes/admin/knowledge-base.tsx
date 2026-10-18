import { createFileRoute } from "@tanstack/react-router";
import AdminKnowledgeBase from "@/pages/admin/KnowledgeBase";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/knowledge-base")({
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Knowledge Base">
        <AdminKnowledgeBase />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
