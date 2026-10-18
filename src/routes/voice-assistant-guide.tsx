import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import VoiceAssistantGuide from "@/pages/VoiceAssistantGuide";
import { RouteErrorBoundary } from "@/components/shared/RouteErrorBoundary";

export const Route = createFileRoute("/voice-assistant-guide")({
  head: () => pageHead({
    title: "AI Voice Assistant Guide — How 3ʙɪ Works",
    description: "How the 3ʙɪ AI voice assistant works: real-time talk, saved agents, a knowledge base for your business, and a website widget.",
    path: "/voice-assistant-guide",
  }),
  component: () => (
    <RouteErrorBoundary routeName="Voice assistant guide">
      <VoiceAssistantGuide />
    </RouteErrorBoundary>
  ),
});
