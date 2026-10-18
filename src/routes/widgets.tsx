import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import WidgetsRedirect from "@/pages/WidgetsRedirect";

export const Route = createFileRoute("/widgets")({
  head: () => pageHead({ title: "Widgets", description: "Sign in to manage Voice by 3BI widgets for your website.", path: "/widgets", noIndex: true }),
  component: WidgetsRedirect,
});
