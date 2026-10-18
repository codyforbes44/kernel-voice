import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import WidgetsRedirect from "@/pages/WidgetsRedirect";

export const Route = createFileRoute("/widgets")({
  head: () => pageHead({ title: "Widgets", path: "/widgets", noIndex: true }),
  component: WidgetsRedirect,
});
