import { Link } from "@tanstack/react-router";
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

import { NAV_LINKS } from "./landing-data";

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

export function LandingNav({
  dusk,
  onToggleDusk,
}: {
  dusk: boolean;
  onToggleDusk: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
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
  }, []);

  return (
    <header className="ld-nav-col">
      <div
        className={`ld-nav-card ${open ? "bottom-3 max-h-[calc(100svh-24px)] overflow-y-auto" : ""}`}
      >
        <div aria-hidden="true" className="ld-nav-strip" />

        <div className="relative flex items-center gap-3 px-3 py-2.5 lg:gap-2.5 lg:px-2 lg:py-0">
          <a
            aria-label="BRB, back to top"
            className="shrink-0 transition-transform hover:scale-105"
            href="#opening"
            onClick={() => setOpen(false)}
          >
            <BrandIcon className="size-11 lg:size-14" />
          </a>

          <div className="mr-auto grid justify-items-start gap-1">
            <span className="text-xl leading-none font-semibold tracking-tight text-[#f8fbf4]">
              BRB
            </span>
            <span className="ld-badge-dark">AI job search</span>
          </div>

          <button
            aria-controls="ld-nav-panel"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="ld-iconbtn-dark lg:hidden"
            onClick={() => setOpen((v) => !v)}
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
            BRB watches career sites around the clock and shows you which roles
            fit your experience.
          </p>

          <nav aria-label="Sections">
            <ul className="grid gap-0.5 lg:-mx-3">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    aria-current={activeId === item.id ? "true" : undefined}
                    className="ld-nav-link"
                    href={item.href}
                    onClick={() => setOpen(false)}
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
                aria-label="Open profile"
                className="ld-iconbtn-dark w-full"
                onClick={() => setOpen(false)}
                title="Profile"
                to="/profile"
              >
                <ProfileIcon size={16} />
              </Link>
            </div>

            <Link
              className="ld-btn-light w-full"
              onClick={() => setOpen(false)}
              to="/app"
            >
              Open assistant
              <ArrowIcon size={12} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
