import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { HeroJobCard } from "@/components/hero-job-card";
import { ArrowIcon } from "@/components/pixel-icons";

import { HIRING_COMPANIES } from "./landing-data";
import { SignalHorizonScene } from "./pixel-scenes";

// Positions are tile centers, measured from the edges of the hero.
const heroLogos = [
  { mobile: [46, 9], name: "apple", size: 4.4, tilt: 9, x: 30, y: 10 },
  { mobile: [13, 15], name: "google", size: 6.8, tilt: -13, x: 13, y: 21 },
  { name: "openai", size: 5.4, tilt: 8, x: 3, y: 40 },
  { name: "meta", size: 4.6, tilt: -8, x: 7, y: 64 },
  { mobile: [18, 89], name: "atlassian", size: 6.1, tilt: 12, x: 17, y: 80 },
  { name: "anthropic", size: 4.2, tilt: -6, x: 34, y: 92 },
  { name: "adobe", size: 4, tilt: -10, x: 64, y: 8 },
  { mobile: [83, 13], name: "spotify", size: 6, tilt: 11, x: 83, y: 16 },
  { name: "airbnb", size: 5.6, tilt: -12, x: 95, y: 34 },
  { name: "netflix", size: 4.1, tilt: 7, x: 96, y: 58 },
  { mobile: [86, 87], name: "microsoft", size: 6.6, tilt: -9, x: 87, y: 76 },
  { mobile: [55, 93], name: "tesla", size: 5, tilt: 13, x: 70, y: 89 },
] as const;

export function LandingHero({ dusk }: { dusk: boolean }) {
  return (
    <section aria-labelledby="op-title" id="opening">
      <div className="ld-hero">
        <div className="ld-employers" aria-hidden="true">
          {heroLogos.map((logo, i) => (
            <span
              key={logo.name}
              data-mobile={"mobile" in logo || undefined}
              style={
                {
                  "--opacity": Math.min(1, logo.size / 6),
                  "--size": `${logo.size}cqw`,
                  "--tilt": `${logo.tilt}deg`,
                  "--x": `${logo.x}%`,
                  "--y": `${logo.y}%`,
                  ...("mobile" in logo && {
                    "--mobile-x": `${logo.mobile[0]}%`,
                    "--mobile-y": `${logo.mobile[1]}%`,
                  }),
                  animationDelay: `${-1.7 * i}s`,
                } as CSSProperties
              }
            >
              <img
                width={32}
                height={32}
                src={`/company-logos/${logo.name}.svg`}
                alt=""
              />
            </span>
          ))}
        </div>
        <div className="ld-hero-content">
          <a
            className="ld-hero-pill group"
            href="https://github.com/parazeeknova/brb"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              aria-hidden="true"
              className="size-[18px]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            BRB is open source
            <ArrowIcon
              className="transition-transform group-hover:translate-x-1"
              size={11}
            />
          </a>
          <h1 className="ld-hero-title" id="op-title">
            Find a job that fits{" "}
            <span className="block">
              what <span aria-hidden="true" className="ld-orbit-tile" /> you do
              best.
            </span>
          </h1>
          <p className="ld-hero-lead ld-lead">
            BRB checks company career pages and ranks open roles by how closely
            they match your experience.
          </p>
          <div className="ld-hero-actions flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link className="ld-btn group" to="/app">
              Start my search
              <ArrowIcon
                className="transition-transform group-hover:translate-x-1"
                size={12}
              />
            </Link>
            <a className="ld-link" href="#matching">
              How it works
            </a>
          </div>
        </div>
      </div>

      {/* Second section: rounded card-in-tray showcase with big animated pills */}
      <div className="ld-stage-section relative overflow-hidden bg-[#121e15] px-4 py-14 sm:px-8 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(74, 158, 96, 0.24), transparent 56%), linear-gradient(180deg, #162418 0%, #0e1710 100%)",
          }}
        />
        <SignalHorizonScene />

        <div className="ld-stage-card relative z-10 mx-auto max-w-[640px]">
          <div className="ld-tray border-white/15 bg-white/[0.08] p-2.5 backdrop-blur-md">
            <div className="rounded-[28px] bg-[var(--ld-paper)] p-4 text-[var(--ld-ink)] shadow-[var(--ld-shadow-card)] sm:p-6">
              <HeroJobCard blockSize={8} duration={1800} />
            </div>
          </div>
        </div>
      </div>

      {/* Hiring companies logo strip */}
      <div className="border-t border-[var(--ld-line)] bg-[var(--ld-paper)] py-7">
        <p className="font-pixel mb-4 text-center text-[11px] tracking-widest text-[var(--ld-muted)] uppercase">
          Companies hiring across tracked boards
        </p>
        <div
          aria-label="Companies hiring"
          className="logo-marquee mx-auto max-w-[920px]"
          role="region"
        >
          <div className="logo-marquee-track">
            {[0, 1].map((dup) => (
              <div
                aria-hidden={dup === 1 || undefined}
                className="logo-marquee-set"
                inert={dup === 1}
                key={dup}
              >
                {HIRING_COMPANIES.map((company) => (
                  <img
                    alt={dup === 1 ? "" : `${company.name} logo`}
                    className={`logo-marquee-image ${company.lightenInDark ? "logo-marquee-image--lighten-in-dark" : ""}`}
                    decoding="async"
                    height={36}
                    key={`${dup}-${company.file}`}
                    src={`/company-logos/${dusk && company.darkFile ? company.darkFile : company.file}.svg`}
                    style={
                      {
                        "--company-logo-width": `${company.width}px`,
                      } as CSSProperties
                    }
                    width={company.width}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
