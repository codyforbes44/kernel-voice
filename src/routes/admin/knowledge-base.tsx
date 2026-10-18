import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import AdminKnowledgeBase from "@/pages/admin/KnowledgeBase";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/admin/knowledge-base")({
  head: () => pageHead({ title: "Admin · Knowledge Base", description: "Manage Voice by 3BI assistant knowledge.", path: "/admin/knowledge-base", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Knowledge Base">
        <AdminKnowledgeBase />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
