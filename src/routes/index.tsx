import { createFileRoute } from "@tanstack/react-router";

const title = "RICE Prioritization Tool — Prioritize with confidence";
const description =
  "Evaluate, compare, and prioritize product features using the RICE framework.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The whole app is the static page in docs/index.html (served by GitHub Pages).
// public/rice.html is a byte-identical copy of it; this route only displays it.
function Index() {
  return (
    <iframe
      src="/rice.html"
      title="RICE Prioritization Tool"
      className="block h-dvh w-full border-0"
    />
  );
}
