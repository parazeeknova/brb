import { Link } from "@tanstack/react-router";

import { ArrowIcon, SparkleIcon } from "@/components/pixel-icons";
import {
  AUTOFILL_MINUTES_PER_CREDIT,
  AUTOFILL_TOP_UP,
  PRICING_PLANS,
} from "@/lib/pricing";

const portfolios = [
  ["yc", "Combinator", "https://www.ycombinator.com/companies"],
  ["sequoia", "Sequoia Capital", "https://sequoiacap.com/our-companies/"],
  ["a16z", "Andreessen Horowitz", "https://a16z.com/portfolio/"],
  ["accel", "Accel", "https://www.accel.com/companies"],
  ["lightspeed", "Lightspeed", "https://lsvp.com/companies/"],
  ["greylock", "Greylock", "https://greylock.com/portfolio/"],
  ["bessemer", "Bessemer Venture Partners", "https://www.bvp.com/portfolio"],
  ["founders", "Founders Fund", "https://foundersfund.com/portfolio/"],
] as const;

export function LandingProof() {
  return (
    <>
      <section id="notes" aria-labelledby="notes-title">
        <div className="ld-wrap">
          <h2
            id="notes-title"
            className="text-center text-sm font-medium text-[var(--ld-muted)]"
          >
            Explore startups backed by
          </h2>
          <ul className="ld-investors">
            {portfolios.map(([id, name, url]) => (
              <li key={id}>
                <a href={url} data-firm={id} target="_blank" rel="noreferrer">
                  {id === "yc" ? (
                    <>
                      <img
                        alt="Y"
                        src="/source-logos/y-combinator.svg"
                        width={22}
                        height={22}
                      />{" "}
                      {name}
                    </>
                  ) : (
                    <img
                      alt={name}
                      src={`/investors/${id}.svg`}
                      width={130}
                      height={30}
                      loading="lazy"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Pricing (mirrors ref/index.html #prices with BRB's real PRICING_PLANS) */}
      <section aria-labelledby="pricing-title" id="pricing">
        <div className="ld-wrap">
          <div className="mb-9 grid gap-4 md:grid-cols-2 md:items-end md:gap-8">
            <div className="grid gap-2">
              <p className="font-pixel text-moss text-xs tracking-widest uppercase">
                Room for your next chapter
              </p>
              <h2 className="ld-h2" id="pricing-title">
                Start small. Step up when you need to.
              </h2>
            </div>
            <p className="max-w-[32em] text-[var(--ld-muted)]">
              A free starting point, a student-friendly plan, and more room for
              an active search. Monthly pricing. No annual commitment.
            </p>
          </div>

          <ul className="grid gap-4 md:grid-cols-2">
            {PRICING_PLANS.map((plan) => (
              <li className="ld-pr-card flex flex-col" key={plan.id}>
                <div className="ld-pr-inner">
                  <div
                    className={`ld-pr-face flex flex-col rounded-[36px] p-2 ${
                      plan.recommended
                        ? "border-2 border-[var(--honey-top)] bg-[color-mix(in_oklab,var(--honey)_12%,var(--ld-tray))]"
                        : "border border-[var(--ld-line)] bg-[var(--ld-tray)]"
                    }`}
                  >
                    <article className="ld-card flex flex-1 flex-col gap-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="grid gap-1">
                          <h3 className="ld-h3">{plan.name}</h3>
                          <p className="text-sm text-[var(--ld-muted)]">
                            {plan.description}
                          </p>
                        </div>
                        {plan.recommended ? (
                          <span className="gem gem-fit font-pixel shrink-0 px-2.5 py-1 text-[10px]">
                            Active search
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="text-moss grid size-10 shrink-0 place-items-center rounded-full bg-[var(--ld-tray)]"
                          >
                            <SparkleIcon size={14} />
                          </span>
                        )}
                      </div>

                      <ul className="flex flex-wrap gap-1.5">
                        <li className="ld-badge text-xs">
                          {plan.matchFrequency}
                        </li>
                        <li className="ld-badge text-xs">
                          {plan.chatMessages} chat msgs / mo
                        </li>
                        <li className="ld-badge text-xs">
                          {plan.documentPacks} packs / mo
                        </li>
                        <li className="ld-badge text-xs">
                          {plan.autofillCredits
                            ? `${plan.autofillCredits} autofill credits`
                            : "Manual apply"}
                        </li>
                      </ul>

                      <p className="text-xs text-[var(--ld-muted)]">
                        {plan.autofillCredits
                          ? `Up to ${plan.autofillCredits * AUTOFILL_MINUTES_PER_CREDIT} minutes of active autofill.`
                          : "No browser automation included."}
                      </p>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-[var(--ld-line)] pt-4">
                        <p className="grid leading-tight">
                          <span className="font-pixel text-3xl font-normal">
                            ${plan.priceUsd}
                          </span>
                          <span className="text-xs text-[var(--ld-muted)]">
                            per month
                          </span>
                        </p>
                        <Link
                          className={plan.recommended ? "ld-btn" : "ld-link"}
                          to="/app"
                        >
                          {plan.recommended ? (
                            <>
                              Explore preview <ArrowIcon size={11} />
                            </>
                          ) : (
                            "Explore the preview"
                          )}
                        </Link>
                      </div>
                    </article>
                  </div>

                  {/* Dark back face revealed during the 3D flip */}
                  <div aria-hidden="true" className="ld-pr-back">
                    <span className="text-[clamp(38px,4.6vw,58px)] leading-none font-semibold tracking-[-0.04em]">
                      {plan.name}
                    </span>
                    <span className="font-pixel text-sm text-[#a8bda6]">
                      ${plan.priceUsd} / month
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* 3-column footnote strip */}
          <div className="ld-tray mt-5">
            <div className="ld-card grid gap-5 text-sm sm:grid-cols-3">
              <div>
                <h3 className="font-pixel text-xs">One pack, one role.</h3>
                <p className="mt-2 leading-relaxed text-[var(--ld-muted)]">
                  A tailored resume and cover letter for one job, grounded in
                  your profile. Use them even when you apply manually.
                </p>
              </div>
              <div>
                <h3 className="font-pixel text-xs">Autofill you control.</h3>
                <p className="mt-2 leading-relaxed text-[var(--ld-muted)]">
                  One credit covers up to {AUTOFILL_MINUTES_PER_CREDIT} active
                  browser minutes. Longer forms ask first. You review and
                  submit.
                </p>
              </div>
              <div>
                <h3 className="font-pixel text-xs">
                  A little extra, if needed.
                </h3>
                <p className="mt-2 leading-relaxed text-[var(--ld-muted)]">
                  Planned top-up: {AUTOFILL_TOP_UP.credits} autofill credits for
                  ${AUTOFILL_TOP_UP.priceUsd}. No automatic top-ups or lock-in.
                </p>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-[var(--ld-muted)]">
            No interview or offer guarantees. An autofill credit covers browser
            work, not a guaranteed completed application. Applicable taxes will
            be shown before payment when billing launches.
          </p>
        </div>
      </section>
    </>
  );
}
