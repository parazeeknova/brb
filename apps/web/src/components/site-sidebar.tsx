import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

import { BrandIcon } from "@/components/brand-icon";
import {
  ArrowIcon,
  CardIcon,
  ClockIcon,
  GitHubIcon,
  LeafIcon,
  MoonIcon,
  PinIcon,
  ProfileIcon,
  QuestionIcon,
  SearchIcon,
  SparkleIcon,
  SunIcon,
} from "@/components/pixel-icons";

import { NAV_LINKS } from "./landing/landing-data";
import type { Mode, AppTab, ProfilePage } from "./site-shell";

const glyphs = {
  card: CardIcon,
  clock: ClockIcon,
  leaf: LeafIcon,
  pin: PinIcon,
  question: QuestionIcon,
  search: SearchIcon,
  sparkle: SparkleIcon,
};

function NavGlyph({ icon }: { icon: keyof typeof glyphs }) {
  const Icon = glyphs[icon];
  return <Icon size={16} />;
}

const headings = {
  assistant: "Assistant",
  home: "AI job search",
  profile: "Your profile",
};
const descriptions = {
  assistant: "Ask about a role, then browse your matches.",
  home: "BRB watches career sites around the clock and shows you which roles fit your experience.",
  profile:
    "Review the experience and preferences BRB uses to match you with jobs.",
};
const appTabs = [
  ["chat", "Chat", SparkleIcon],
  ["jobs", "Jobs", SearchIcon],
] as const;
const profilePages = [
  ["Overview", "Overview", ProfileIcon],
  ["Experience", "Experience", SparkleIcon],
  ["Activity", "Activity", ClockIcon],
  ["Settings", "Settings", CardIcon],
] as const;

export function SiteSidebar({
  mode,
  tab,
  setTab,
  page,
  setPage,
  dusk,
  onToggleDusk,
}: {
  mode: Mode;
  tab: AppTab;
  setTab: (tab: AppTab) => void;
  page: ProfilePage;
  setPage: (page: ProfilePage) => void;
  dusk: boolean;
  onToggleDusk: () => void;
}) {
  const [menu, setMenu] = useState<Mode | null>(null);
  const open = menu === mode;
  const closeMenu = () => setMenu(null);
  const home = mode === "home";
  const assistant = mode === "assistant";
  const active = assistant ? tab : page;
  const options = assistant ? appTabs : profilePages;
  const action = assistant ? "View profile" : "Open assistant";
  useEffect(() => {
    if (!open) {
      return;
    }
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(null);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const [activeId, setActiveId] = useState<string>("overview");
  const selectedIndex = home
    ? NAV_LINKS.findIndex((item) => item.id === activeId)
    : options.findIndex(([id]) => id === active);

  useEffect(() => {
    if (!home) {
      return;
    }
    const sections = NAV_LINKS.map((l) =>
      document.querySelector<HTMLElement>(`#${l.id}`)
    ).filter((el): el is HTMLElement => el !== null);
    if (!sections.length || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | undefined;
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            (!best || entry.intersectionRatio > best.intersectionRatio)
          ) {
            best = entry;
          }
        }
        if (best?.target.id) {
          setActiveId(best.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    for (const s of sections) {
      observer.observe(s);
    }
    return () => observer.disconnect();
  }, [home]);

  return (
    <header
      className={home ? "ld-nav-col" : "ld-nav-col brb-landing"}
      data-mode={mode}
    >
      <div
        className={`ld-nav-card ${open ? "bottom-3 max-h-[calc(100svh-24px)] overflow-y-auto" : ""}`}
      >
        <div aria-hidden="true" className="ld-nav-strip" />

        <div className="relative flex items-center gap-3 px-3 py-2.5 lg:gap-2.5 lg:px-2 lg:py-0">
          <Link
            aria-label="BRB home"
            className="shrink-0 transition-transform hover:scale-105"
            to="/"
            hash="opening"
            onClick={closeMenu}
          >
            <BrandIcon className="size-11 lg:size-14" />
          </Link>

          <div className="mr-auto grid justify-items-start gap-1">
            <span className="text-xl leading-none font-semibold tracking-tight text-[#f8fbf4]">
              BRB
            </span>
            <span className="ld-badge-dark" key={mode}>
              {headings[mode]}
            </span>
          </div>

          {assistant && (
            <button
              className="ld-nav-switch lg:hidden"
              type="button"
              onClick={() => {
                setTab(tab === "chat" ? "jobs" : "chat");
                closeMenu();
              }}
            >
              {tab === "chat" ? "Jobs" : "Chat"} <ArrowIcon size={10} />
            </button>
          )}
          <button
            aria-controls="ld-nav-panel"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="ld-iconbtn-dark lg:hidden"
            onClick={() => setMenu(open ? null : mode)}
            type="button"
          >
            <span className="sr-only">Menu</span>
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                className={`origin-center transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
                d="M5 9h14"
              />
              <path
                className={`origin-center transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
                d="M5 15h14"
              />
            </svg>
          </button>
        </div>

        <div
          className={`flex-col gap-5 px-4 pt-2 pb-4 lg:flex lg:flex-1 lg:px-2 lg:pt-5 lg:pb-2 ${open ? "flex" : "hidden"}`}
          id="ld-nav-panel"
        >
          <p className="border-t border-dashed border-[#2f4433] pt-4 text-sm leading-[1.4] text-[#a8bda6]">
            {descriptions[mode]}
          </p>

          <nav
            key={mode}
            aria-label={headings[mode]}
            className="ld-context-nav"
          >
            <ul
              className="grid gap-0.5 lg:-mx-3"
              style={{ "--row": selectedIndex } as CSSProperties}
            >
              {home
                ? NAV_LINKS.map((item) => (
                    <li key={item.id}>
                      <a
                        aria-current={activeId === item.id ? "true" : undefined}
                        className="ld-nav-link"
                        href={item.href}
                        onClick={closeMenu}
                      >
                        <span
                          aria-hidden="true"
                          className={`grid size-4 place-items-center transition-colors ${activeId === item.id ? "text-[#9be0a8]" : "text-[#839b82]"}`}
                        >
                          <NavGlyph icon={item.icon} />
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))
                : options.map(([id, label, Icon]) => (
                    <li key={id}>
                      <button
                        type="button"
                        className="ld-nav-link w-full"
                        aria-current={active === id ? "true" : undefined}
                        onClick={() => {
                          if (id === "chat" || id === "jobs") {
                            setTab(id);
                          } else {
                            setPage(id);
                            window.scrollTo(0, 0);
                          }
                          closeMenu();
                        }}
                      >
                        <Icon
                          className={
                            active === id ? "text-[#9be0a8]" : "text-[#839b82]"
                          }
                        />
                        {label}
                      </button>
                    </li>
                  ))}
            </ul>
          </nav>

          <div className="mt-auto grid gap-3">
            <div className="grid grid-cols-3 gap-2">
              <button
                aria-label={
                  dusk ? "Switch to light mode" : "Switch to dark mode"
                }
                className={`ld-iconbtn-dark w-full ${dusk ? "text-[var(--honey-top)]" : ""}`}
                onClick={onToggleDusk}
                title={dusk ? "Light mode" : "Dark mode"}
                type="button"
              >
                {dusk ? <SunIcon size={16} /> : <MoonIcon size={16} />}
              </button>
              <a
                aria-label="BRB on GitHub"
                className="ld-iconbtn-dark w-full"
                href="https://github.com/parazeeknova/brb"
                rel="noreferrer"
                target="_blank"
                title="GitHub"
              >
                <GitHubIcon size={16} />
              </a>
              <Link
                aria-label="Sign in"
                className="ld-iconbtn-dark w-full"
                onClick={closeMenu}
                title="Sign in"
                to="/login"
              >
                <ProfileIcon size={16} />
              </Link>
            </div>

            <Link
              className="ld-btn-light w-full"
              onClick={closeMenu}
              to={assistant ? "/profile" : "/app"}
            >
              <span key={action}>{action}</span>
              <ArrowIcon size={12} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
