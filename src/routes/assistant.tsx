import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import VoiceAssistant from "@/pages/VoiceAssistant";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/assistant")({
  head: () => pageHead({ title: "Voice Assistant", description: "Start a real-time voice conversation with AI.", path: "/assistant" }),
  component: () => (
    <RouteErrorBoundary routeName="Voice Assistant">
      <VoiceAssistant />
    </RouteErrorBoundary>
  ),
});
