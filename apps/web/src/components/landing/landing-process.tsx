import { Link } from "@tanstack/react-router";

import { PipelineDiagram } from "@/components/pixel-diagrams";
import { ArrowIcon, SparkleIcon } from "@/components/pixel-icons";

import { RUN_STEPS } from "./landing-data";

export function LandingProcess() {
  return (
    <>
      {/* One run / Pipeline (mirrors ref/index.html #lessons) */}
      <section aria-labelledby="how-title" id="how">
        <div className="ld-wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div className="grid gap-2">
              <p className="font-pixel text-moss text-xs tracking-widest uppercase">
                Discovery to decision
              </p>
              <h2 className="ld-h2 max-w-[14em]" id="how-title">
                What happens in one run
              </h2>
            </div>
            <Link className="ld-btn" to="/app">
              Open assistant
              <ArrowIcon size={12} />
            </Link>
          </div>

          <div className="grid gap-4">
            {/* Full-width Pipeline diagram tray so pixel walkers have room */}
            <div className="ld-tray min-w-0">
              <div className="ld-card grid gap-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-pixel text-moss text-xs">
                    PIPELINE · LIVE LOOP
                  </span>
                  <span className="text-xs text-[var(--ld-muted)]">
                    Ranking stays apart from discovery
                  </span>
                </div>
                <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-canvas)] p-3 sm:p-5">
                  <PipelineDiagram />
                </div>
                <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-[var(--ld-line)] pt-4">
                  {["Claude Code", "pi", "Codex"].map((agent) => (
                    <span
                      className="ld-badge font-pixel text-[11px]"
                      key={agent}
                    >
                      <SparkleIcon className="text-moss" size={10} />
                      {agent}
                      <span className="text-honey">· soon</span>
                    </span>
                  ))}
                  <span className="ml-auto text-xs text-[var(--ld-muted)]">
                    Local agents coming soon
                  </span>
                </div>
              </div>
            </div>

            {/* Clean step grid below diagram (zero horizontal clipping!) */}
            <div className="ld-tray min-w-0">
              <ol className="ld-card grid gap-x-8 gap-y-2 md:grid-cols-2">
                {RUN_STEPS.map((step, i) => (
                  <li
                    className={`ld-timeline-item ${i === RUN_STEPS.length - 1 ? "md:col-span-2" : ""}`}
                    key={step.title}
                  >
                    <h3 className="ld-h3">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--ld-muted)]">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="belief-title" id="belief">
        <div className="ld-wrap">
          <div className="ld-tray ld-evening">
            <div className="ld-card ld-evening-frame">
              {/* Photo from the belief section in ref/index.gsap.html, Unsplash 1756032433560-56547efed550 */}
              <div className="ld-evening-photo">
                <img
                  alt=""
                  loading="lazy"
                  width={1390}
                  height={927}
                  src="/evening-study.jpg"
                />
              </div>
              <div className="ld-evening-copy">
                <p className="font-pixel text-moss mb-2 text-xs tracking-widest uppercase">
                  After hours
                </p>
                <h2 className="ld-h2 text-balance" id="belief-title">
                  Your evenings{" "}
                  <span className="font-pixel text-moss font-normal">
                    are yours.
                  </span>
                </h2>
                <div className="ld-evening-action mt-5 flex flex-wrap items-center justify-between gap-5 border-t border-dashed border-white/25 pt-5">
                  <p className="max-w-[48ch] flex-[1_1_290px] leading-relaxed text-[#e3ebdf]">
                    BRB checks job boards while you’re away. Come back to a
                    shortlist that explains why each role fits.
                  </p>
                  <Link className="ld-btn-light" to="/app">
                    Start my search <ArrowIcon size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
