import { createFileRoute } from "@tanstack/react-router";

import { ChatTab } from "@/components/chat-tab";
import { JobsTab } from "@/components/jobs-tab";
import { useNavigation } from "@/components/site-shell";

export const Route = createFileRoute("/app")({
  component: Index,
  head: () => ({
    meta: [
      { content: "noindex,follow", name: "robots" },
      { title: "BRB · Assistant" },
      {
        content:
          "Chat with your assistant and browse fresh jobs matched to your profile every day.",
        name: "description",
      },
      { content: "BRB · Assistant", property: "og:title" },
      {
        content:
          "Fresh jobs matched to you, with honest advice on what to apply for.",
        property: "og:description",
      },
      { content: "website", property: "og:type" },
      { content: "summary_large_image", name: "twitter:card" },
    ],
  }),
});

function Index() {
  const { tab, setTab } = useNavigation();
  return (
    <main className="h-dvh min-w-0 px-4 pt-24 sm:px-8 lg:pt-6 lg:pl-3">
      <div className="h-full" hidden={tab !== "chat"}>
        <ChatTab onOpenJobs={() => setTab("jobs")} />
      </div>
      <div
        className="no-scrollbar h-full overflow-y-auto"
        hidden={tab !== "jobs"}
      >
        <JobsTab />
      </div>
    </main>
  );
}
