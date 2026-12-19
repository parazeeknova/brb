import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import { SiteSidebar } from "./site-sidebar";

export type AppTab = "chat" | "jobs";
export type ProfilePage = "Overview" | "Experience" | "Activity" | "Settings";
export type Mode = "home" | "assistant" | "profile";

const Navigation = createContext<{
  dusk: boolean;
  tab: AppTab;
  page: ProfilePage;
  setTab: (tab: AppTab) => void;
} | null>(null);

export function useNavigation() {
  const value = useContext(Navigation);
  if (!value) {
    throw new Error("Missing site navigation");
  }
  return value;
}

export function SiteShell({
  children,
  path,
}: {
  children: ReactNode;
  path: string;
}) {
  const [dusk, setDusk] = useState(false);
  const [tab, setTab] = useState<AppTab>("chat");
  const [page, setPage] = useState<ProfilePage>("Overview");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dusk);
  }, [dusk]);
  const modes: Record<string, Mode> = {
    "/": "home",
    "/app": "assistant",
    "/profile": "profile",
  };
  const mode = modes[path.replace(/\/$/, "") || "/"];
  if (!mode) {
    return children;
  }
  const home = mode === "home";
  return (
    <Navigation.Provider value={{ dusk, page, setTab, tab }}>
      <div
        className={home ? "brb-landing min-h-dvh" : "site-workspace"}
        data-view={mode}
      >
        <div className={home ? "ld-frame" : "site-frame"}>
          <SiteSidebar
            mode={mode}
            dusk={dusk}
            onToggleDusk={() => setDusk(!dusk)}
            tab={tab}
            setTab={setTab}
            page={page}
            setPage={setPage}
          />
          {children}
        </div>
      </div>
    </Navigation.Provider>
  );
}
