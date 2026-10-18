import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import Profile from "@/pages/Profile";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

export const Route = createFileRoute("/profile")({
  head: () => pageHead({ title: "Profile Settings", description: "Manage your profile settings, avatar, and preferences", path: "/profile", noIndex: true }),
  component: () => (
    <ProtectedRoute>
      <RouteErrorBoundary routeName="Profile">
        <Profile />
      </RouteErrorBoundary>
    </ProtectedRoute>
  ),
});
