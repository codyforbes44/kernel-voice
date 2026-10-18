import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import LandingPage from "@/pages/LandingPage";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title: "ƷBI — Talk to AI. Or build with it.", description: "A real-time AI voice assistant you can use today and embed in your product tomorrow. Multi-engine voice, custom agents, knowledge base, and embeddable widgets.", path: "/", image: "https://voice.3bi.io/og-home.jpg", imageAlt: "Voice by 3BI — Talk to AI. Or build with it." }),
  component: () => (
    <RouteErrorBoundary routeName="Home">
      <LandingPage />
    </RouteErrorBoundary>
  ),
});
