import { createFileRoute } from "@tanstack/react-router";
import VoiceAssistant from "@/pages/VoiceAssistant";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/assistant")({
  component: () => (
    <RouteErrorBoundary routeName="Voice Assistant">
      <VoiceAssistant />
    </RouteErrorBoundary>
  ),
});
