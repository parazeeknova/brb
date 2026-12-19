import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import {
  GateDiagram,
  LearningCurve,
  PixelLoop,
  ThroughputChart,
} from "@/components/pixel-diagrams";

import { MATCHING_STEPS } from "./landing-data";

const DOT_COUNT = 24;
const SHORTLIST_INDICES = new Set([4, 14, 19]);
const PICKED_INDEX = 14;

export function LandingShowcase() {
  const [activeStep, setActiveStep] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(min-width:1024px) and (prefers-reduced-motion:no-preference)",
      () => {
        let previous = 0;
        ScrollTrigger.create({
          end: "bottom 65%",
          onUpdate: ({ progress }) => {
            const next = Math.min(3, Math.floor(progress * 4));
            if (previous !== next) {
              previous = next;
              setActiveStep(next);
            }
          },
          start: "top 55%",
          trigger: "#matching ol",
        });
      }
    );
    return () => media.revert();
  }, []);
  useEffect(() => {
    const root = board.current;
    if (!root) {
      return;
    }
    const idle = getComputedStyle(root).getPropertyValue("--ld-line").trim();
    const dots = root.querySelectorAll<HTMLElement>(".ld-dot");
    const timeline = gsap.timeline({
      defaults: { duration: 0.48, ease: "power2.inOut" },
    });
    for (const [i, dot] of dots.entries()) {
      const short = SHORTLIST_INDICES.has(i);
      const highlighted = activeStep === 2 && short;
      const picked = activeStep === 3 && i === PICKED_INDEX;
      const scan = activeStep === 1;
      const scale =
        [0.58, 1, highlighted ? 1 : 0.33, picked ? 1.1 : 0.3][activeStep] ?? 1;
      let backgroundColor = idle;
      if (highlighted || picked) {
        backgroundColor = "#287044";
      } else if (scan && i % 3 === 0) {
        backgroundColor = "#81ac77";
      }
      const at = (i % 6) * 0.045 + Math.floor(i / 6) * 0.025;
      timeline
        .to(dot, { backgroundColor, scale }, at)
        .to(
          dot.querySelector("b"),
          { duration: 0.24, opacity: highlighted || picked ? 1 : 0 },
          at + 0.12
        );
    }
    timeline.to(
      root.querySelector(".ld-match-face"),
      {
        opacity: activeStep === 3 ? 1 : 0.45,
        scale: activeStep === 3 ? 1 : 0.82,
        x: activeStep === 3 ? 0 : 12,
      },
      0.28
    );
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      timeline.progress(1);
    }
    // Preserve the current frame if the user skips or reverses a step.
    return () => {
      timeline.kill();
    };
  }, [activeStep]);

  const labels: Record<number, string> = {
    14: activeStep === 3 ? "✓" : "RS",
    19: "BE",
    4: "GO",
  };
  return (
    <>
      {/* Overview 2x2 grid (mirrors ref/index.html #tutors with BRB's live pixel diagrams) */}
      <section aria-labelledby="overview-title" id="overview">
        <div className="ld-wrap">
          <div className="mb-9 grid gap-4 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-8">
            <h2 className="ld-h2" id="overview-title">
              Fast where it should be.{" "}
              <span className="font-pixel text-moss font-normal">Careful</span>{" "}
              where it counts.
            </h2>
            <p className="max-w-[34em] text-[var(--ld-muted)]">
              BRB reads thousands of postings a minute so you don&apos;t have
              to, then slows right down before anything goes out with your name
              on it.
            </p>
          </div>

          <ul className="ld-parallax-grid grid gap-4 md:grid-cols-2">
            {/* Card 1: One loop */}
            <li className="ld-tray flex flex-col">
              <div className="ld-card flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-moss text-xs">
                    01 / LOOP
                  </span>
                  <span className="ld-badge text-xs">24/7</span>
                </div>
                <h3 className="ld-h3">One loop, always running</h3>
                <div className="mt-auto overflow-hidden rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-canvas)] p-3">
                  <PixelLoop />
                </div>
                <p className="text-sm leading-relaxed text-[var(--ld-muted)]">
                  Every application feeds back what got replies and what stayed
                  silent.
                </p>
              </div>
            </li>

            {/* Card 2: Throughput */}
            <li className="ld-tray flex flex-col">
              <div className="ld-card flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-moss text-xs">
                    02 / SPEED
                  </span>
                  <span className="ld-badge text-xs">Log scale</span>
                </div>
                <h3 className="ld-h3">Peak throughput / min</h3>
                <div className="mt-auto overflow-hidden rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-canvas)] p-3">
                  <ThroughputChart />
                </div>
                <p className="text-sm leading-relaxed text-[var(--ld-muted)]">
                  Fresh roles land while others are still refreshing. Fast at
                  finding, slow at applying.
                </p>
              </div>
            </li>

            {/* Card 3: Learning curve */}
            <li className="ld-tray flex flex-col">
              <div className="ld-card flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-moss text-xs">
                    03 / LEARN
                  </span>
                  <span className="ld-badge text-xs">
                    <span className="text-honey">■</span> Promoted
                  </span>
                </div>
                <h3 className="ld-h3">It gets sharper</h3>
                <div className="mt-auto overflow-hidden rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-canvas)] p-3">
                  <LearningCurve />
                </div>
                <p className="text-sm leading-relaxed text-[var(--ld-muted)]">
                  Week four picks beat week one. Qualified applications climb as
                  outcomes roll in.
                </p>
              </div>
            </li>

            {/* Card 4: Fails closed */}
            <li className="ld-tray flex flex-col">
              <div className="ld-card flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-moss text-xs">
                    04 / TRUST
                  </span>
                  <span className="ld-badge text-xs">0 generic</span>
                </div>
                <h3 className="ld-h3">Fails closed</h3>
                <div className="mt-auto overflow-hidden rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-canvas)] p-3">
                  <GateDiagram />
                </div>
                <p className="text-sm leading-relaxed text-[var(--ld-muted)]">
                  If a claim can&apos;t be backed by your real work, it never
                  gets sent.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Matching narrowing board (mirrors ref/index.html #matching) */}
      <section aria-labelledby="matching-title" id="matching">
        <div className="ld-wrap">
          <div className="mb-10 grid max-w-[40em] gap-3">
            <p className="font-pixel text-moss text-xs tracking-widest uppercase">
              Signal over noise
            </p>
            <h2 className="ld-h2" id="matching-title">
              How we find the roles that fit
            </h2>
            <p className="ld-lead text-[var(--ld-muted)]">
              We don&apos;t hand you a firehose of keyword hits. BRB narrows
              thousands of raw listings down to the few worth your evening.
            </p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
            {/* Sticky narrowing matrix board */}
            <div className="ld-tray lg:sticky lg:top-8" ref={board}>
              <div
                aria-label="1,427 found roles narrowed down to 38 ranked fits and 1 honest match"
                className="ld-card grid gap-5"
                role="img"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--ld-muted)]">
                  <span className="font-pixel">
                    {activeStep === 0 && "Your profile"}
                    {activeStep === 1 && "1,427 roles scanned"}
                    {activeStep === 2 && "38 ranked fits"}
                    {activeStep === 3 && "1 strong match"}
                  </span>
                  <span className="font-pixel text-moss">
                    Step {activeStep + 1} / 4
                  </span>
                </div>

                {/* Dot grid */}
                <div
                  aria-hidden="true"
                  className="grid grid-cols-6 gap-2 py-2 sm:gap-2.5"
                >
                  {Array.from({ length: DOT_COUNT }, (_, idx) => (
                    <div key={idx} className="grid place-items-center">
                      <span className="ld-dot font-pixel bg-[var(--ld-line)] text-xs text-white">
                        <b className="opacity-0">{labels[idx]}</b>
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pairing slot (mirrors ref/index.html .mt-slot) */}
                <div className="grid justify-items-center gap-3 border-t border-dashed border-[var(--ld-line)] pt-4">
                  <div className="flex items-center">
                    <span
                      className={`font-pixel grid size-14 place-items-center rounded-l-full bg-[var(--ld-forest)] text-xs text-[#f4f8ee] transition-transform duration-500 ${activeStep === 3 ? "translate-x-0" : "-translate-x-2 opacity-75"}`}
                    >
                      YOU
                    </span>
                    <span
                      className={`ld-match-face font-pixel grid size-14 place-items-center rounded-r-full text-xs ${
                        activeStep === 3
                          ? "bg-[var(--ld-live)] text-[#0d1c12] shadow-md"
                          : "bg-[var(--ld-tray)] text-[var(--ld-muted)]"
                      }`}
                    >
                      {activeStep === 3 ? "FIT" : "FIT"}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="ld-badge font-pixel text-[11px]">
                      {activeStep >= 1 ? "1,102 deduped" : "Resume + proof"}
                    </span>
                    <span className="ld-badge font-pixel text-[11px]">
                      {activeStep >= 3 ? "Plain verdict" : "6+ live sources"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1 lg:hidden">
              {MATCHING_STEPS.map((step, i) => (
                <button
                  className="ld-choice"
                  type="button"
                  key={step.label}
                  onClick={() => setActiveStep(i)}
                  aria-pressed={activeStep === i}
                >
                  {step.label}
                </button>
              ))}
            </div>
            <ol className="grid">
              {MATCHING_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <li
                    className={`border-t border-dashed border-[var(--ld-line)] first:border-t-0`}
                    key={step.label}
                  >
                    <button
                      className="grid w-full gap-2.5 py-6 text-left transition-opacity hover:opacity-100"
                      onClick={() => setActiveStep(idx)}
                      aria-pressed={isActive}
                      type="button"
                    >
                      <span
                        className={`font-pixel inline-flex min-h-7 w-fit items-center rounded-full px-3 text-[11px] transition-colors ${
                          isActive
                            ? "bg-[#132016] text-[#f4f8ee] dark:bg-[var(--honey-top)] dark:text-[#1c1808]"
                            : "bg-[var(--ld-tray)] text-[var(--ld-muted)]"
                        }`}
                      >
                        {step.label}
                      </span>
                      <h3 className="ld-h3">{step.title}</h3>
                      <p className="max-w-[29em] text-[15px] leading-relaxed text-[var(--ld-muted)]">
                        {step.body}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
