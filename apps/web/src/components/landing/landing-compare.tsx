import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { ArrowIcon } from "@/components/pixel-icons";

import { BrandIcon } from "../brand-icon";

const COMPARE_CARDS = [
  {
    featured: false,
    id: "boards",
    kicker: "High volume",
    points: [
      "Same PDF everywhere",
      "Noisy, stale listings",
      "Lost in the pile",
    ],
    scene: ["linkedin.svg", "ashby.png", "lever.png", "y-combinator.svg"].map(
      (file) => <img key={file} alt="" src={`/source-logos/${file}`} />
    ),
    title: "Auto-apply & boards",
  },
  {
    featured: false,
    id: "chatgpt",
    kicker: "Manual search",
    points: [
      "Sounds unmistakably AI",
      "You hunt every link",
      "Tracks nothing for you",
    ],
    scene: <img alt="" src="/company-logos/openai.svg" />,
    title: "ChatGPT",
  },
  {
    featured: true,
    id: "brb",
    kicker: "Personal shortlist",
    points: [
      "Fresh ATS roles daily",
      "Grounded in real work",
      "Learns every outcome",
    ],
    scene: <BrandIcon className="ld-brand-stamp" />,
    title: "BRB",
  },
] as const;

export function LandingCompare() {
  return (
    <>
      {/* Comparison section (ref/index.html card-in-tray rhythm, zero fluff) */}
      <section aria-labelledby="compare-title" id="compare">
        <div className="ld-wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div className="grid gap-2">
              <p className="font-pixel text-moss text-xs tracking-widest uppercase">
                Why BRB
              </p>
              <h2 className="ld-h2 text-balance" id="compare-title">
                Not auto-apply. Not{" "}
                <span className="font-pixel text-moss font-normal">
                  ChatGPT.
                </span>
              </h2>
            </div>
            <Link className="ld-link" to="/app">
              Try the assistant →
            </Link>
          </div>

          <ul className="ld-compare-grid grid gap-4 md:grid-cols-3">
            {COMPARE_CARDS.map((card, idx) => (
              <li
                className={`flex flex-col rounded-[32px] p-2 ${
                  card.featured
                    ? "border-2 border-[var(--honey-top)] bg-[#132016] text-[#f4f8ee] shadow-[var(--ld-shadow-card)]"
                    : "border border-[var(--ld-line)] bg-[var(--ld-tray)]"
                }`}
                key={card.id}
                style={{ "--i": idx } as CSSProperties}
              >
                <article
                  className={`flex flex-1 flex-col gap-4 rounded-[24px] p-3 sm:p-4 ${
                    card.featured
                      ? "bg-[#1a2b1e] text-[#f4f8ee]"
                      : "bg-[var(--ld-paper)] text-[var(--ld-ink)] shadow-[var(--ld-shadow-card)]"
                  }`}
                >
                  <div aria-hidden="true" className="ld-stamps">
                    {card.scene}
                  </div>
                  {/* Concise title + scannable 3-4 word points */}
                  <div className="grid gap-1 px-1">
                    <span
                      className={`font-pixel text-[10px] tracking-wider uppercase ${
                        card.featured
                          ? "text-[#8ee09e]"
                          : "text-[var(--ld-muted)]"
                      }`}
                    >
                      {card.kicker}
                    </span>
                    <h3
                      className={`text-lg font-semibold tracking-tight ${
                        card.featured
                          ? "text-[#f8fbf4]"
                          : "text-[var(--ld-ink)]"
                      }`}
                    >
                      {card.title}
                    </h3>
                  </div>

                  <ul
                    className={`grid gap-2 border-t border-dashed px-1 pt-3 text-[13.5px] font-medium ${
                      card.featured
                        ? "border-white/15 text-[#dcead8]"
                        : "border-[var(--ld-line)] text-[var(--ld-muted)]"
                    }`}
                  >
                    {card.points.map((pt) => (
                      <li className="flex items-center gap-2" key={pt}>
                        <span
                          aria-hidden="true"
                          className={`size-1.5 shrink-0 rounded-[1px] ${
                            card.featured
                              ? "bg-[#6ee087]"
                              : "bg-[var(--ld-soft-ink)]"
                          }`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {card.featured && (
                    <Link
                      className="ld-btn-light mt-auto w-full justify-center"
                      to="/app"
                    >
                      Open BRB
                      <ArrowIcon size={11} />
                    </Link>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Iconic split-halves merge section (exact port of ref/index.html .op-second) */}
      <section
        aria-labelledby="sources-title"
        className="!border-y-0 !bg-[#121e15] !p-0"
        id="sources"
      >
        <div className="ld-merge-section">
          <div className="ld-merge-stage">
            <div aria-hidden="true" className="ld-merge-sheet" />
            <div className="ld-merge-card">
              {/* Two D-shaped halves starting wide apart over the card edges, snapping into one pill */}
              <div className="ld-merge-pair">
                {/* Left half: Hiring team */}
                <figure className="ld-merge-a relative m-0 overflow-hidden bg-[#1a2c1e]">
                  <img
                    alt="Hiring manager standing in warm window light"
                    className="size-full object-cover object-[50%_30%]"
                    decoding="async"
                    height={1052}
                    src="https://images.unsplash.com/photo-1773394187175-e7d70aa9a8d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBwb3J0cmFpdCUyMHdpbmRvdyUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NzQyNDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80"
                    width={700}
                  />
                  <figcaption className="absolute bottom-3.5 left-[20%] grid rounded-2xl bg-[#fdfef9] px-3.5 py-1.5 text-left leading-tight shadow-md">
                    <strong className="text-xs font-semibold text-[#132016] sm:text-[13px]">
                      Hiring team
                    </strong>
                    <span className="text-[11px] text-[#4b5c4c]">
                      Direct ATS role
                    </span>
                  </figcaption>
                </figure>

                {/* Right half: Candidate / You */}
                <figure className="ld-merge-b relative m-0 overflow-hidden bg-[#d7e5c5]">
                  <img
                    alt="Candidate looking down in golden evening light"
                    className="size-full object-cover object-[50%_40%]"
                    decoding="async"
                    height={875}
                    src="https://images.unsplash.com/photo-1779497055954-7ad47ee23287?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fG1hbiUyMHBvcnRyYWl0JTIwc29mdCUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NzQyNDl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80"
                    width={700}
                  />
                  <figcaption className="absolute right-[20%] bottom-3.5 grid rounded-2xl bg-[#fdfef9] px-3.5 py-1.5 text-left leading-tight shadow-md">
                    <strong className="text-xs font-semibold text-[#132016] sm:text-[13px]">
                      You
                    </strong>
                    <span className="text-[11px] text-[#4b5c4c]">
                      Real proof only
                    </span>
                  </figcaption>
                </figure>
              </div>

              {/* Big centered headline + 3 fact pills */}
              <h2
                className="ld-merge-promise mx-auto max-w-[15em] px-3 text-[clamp(26px,3.2vw,38px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-[#132016] sm:px-6"
                id="sources-title"
              >
                Every morning, we scan six live boards and hand you only what
                fits.
              </h2>

              <ul className="ld-merge-facts flex flex-wrap justify-center gap-2 px-3">
                {[
                  "6+ direct sources",
                  "0 invented claims",
                  "100% human control",
                ].map((fact, idx) => (
                  <li
                    className="font-pixel inline-flex min-h-8 items-center rounded-full bg-[#eef3e4] px-3.5 text-[11px] font-medium text-[#132016]"
                    key={fact}
                    style={{ "--i": idx } as CSSProperties}
                  >
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
