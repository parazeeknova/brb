import { Link } from "@tanstack/react-router";

import { BrandIcon } from "@/components/brand-icon";
import { ArrowIcon } from "@/components/pixel-icons";

import { FAQS, FOOTER_COLUMNS } from "./landing-data";

export function LandingFaqAndCta() {
  return (
    <>
      {/* FAQ (mirrors ref/index.html #faq) */}
      <section aria-labelledby="faq-title" id="faq">
        <div className="ld-wrap grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="grid gap-5 lg:sticky lg:top-10">
            <div className="grid gap-2">
              <p className="font-pixel text-moss text-xs tracking-widest uppercase">
                Before your next chapter
              </p>
              <h2 className="ld-h2" id="faq-title">
                A few good questions.
              </h2>
            </div>

            <div className="grid justify-items-start gap-3">
              <p className="text-sm leading-relaxed text-[var(--ld-muted)]">
                Still curious about how BRB reads listings or handles your data?
                Inspect the code or open an issue directly.
              </p>
              <a
                className="ld-btn"
                href="https://github.com/parazeeknova/brb/issues"
                rel="noreferrer"
                target="_blank"
              >
                Ask on GitHub
              </a>
            </div>
          </div>

          <div className="grid gap-2.5">
            {FAQS.map((faq) => (
              <details
                className="ld-faq-item rounded-[28px] border border-[var(--ld-line)] bg-[var(--ld-tray)] p-1.5"
                key={faq.q}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-[22px] bg-[var(--ld-paper)] px-5 py-3.5 shadow-sm">
                  <span className="text-[16px] leading-snug font-semibold tracking-tight">
                    {faq.q}
                  </span>
                  <span aria-hidden="true" className="ld-faq-icon" />
                </summary>
                <p className="px-5 pt-3 pb-2.5 text-sm leading-relaxed text-[var(--ld-muted)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA tray (mirrors ref/index.html #contact card-in-tray) */}
      <section aria-labelledby="start-title" id="start">
        <div className="ld-wrap">
          <div className="ld-tray ld-cta-tray grid justify-items-center gap-5 pt-7">
            <BrandIcon className="size-14 rounded-[16px] shadow-[var(--ld-shadow-btn)]" />

            <div className="ld-card ld-cta-card grid w-full justify-items-center gap-4 py-10 text-center sm:py-14">
              <p className="font-pixel text-moss text-xs tracking-widest uppercase">
                Next level: your next role
              </p>
              <h2 className="ld-h2 max-w-[13em] text-balance" id="start-title">
                A little less searching. A lot more possibility.
              </h2>
              <p className="max-w-[30em] leading-relaxed text-[var(--ld-muted)]">
                Let BRB find the roles that fit. Save your energy for what comes
                next.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <Link className="ld-btn group" to="/app">
                  Start your next chapter
                  <ArrowIcon
                    className="transition-transform group-hover:translate-x-1"
                    size={12}
                  />
                </Link>
                <a
                  className="ld-link"
                  href="https://github.com/parazeeknova/brb"
                  rel="noreferrer"
                  target="_blank"
                >
                  Star on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function LandingFooter() {
  return (
    <footer className="ld-footer" id="footer">
      <div className="grid gap-10 rounded-[34px] border border-[var(--ld-line)] bg-[var(--ld-tray)] p-6 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Link
            className="ld-link text-[clamp(22px,2.4vw,30px)] font-semibold tracking-tight"
            to="/app"
          >
            Open BRB assistant
          </Link>
          <Link className="ld-link" to="/login">
            Sign in
          </Link>
          <a
            className="ld-link text-[clamp(18px,2vw,26px)] font-semibold tracking-tight text-[var(--ld-muted)] hover:text-[var(--ld-ink)]"
            href="https://github.com/parazeeknova/brb"
            rel="noreferrer"
            target="_blank"
          >
            github.com/parazeeknova/brb
          </a>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-8 border-t border-dashed border-[var(--ld-line)] pt-7">
          <div className="flex flex-wrap gap-8 sm:gap-12">
            {FOOTER_COLUMNS.map((col) => (
              <nav aria-label={col.heading} key={col.heading}>
                <h2 className="font-pixel text-[11px] tracking-wider text-[var(--ld-muted)] uppercase">
                  {col.heading}
                </h2>
                <ul className="mt-2.5 grid gap-1">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.href === "/app" ? (
                        <Link className="ld-link text-sm" to="/app">
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          className="ld-link text-sm"
                          href={item.href}
                          {...(item.href.startsWith("http")
                            ? { rel: "noreferrer", target: "_blank" }
                            : {})}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="grid gap-2 text-left sm:justify-items-end sm:text-right">
            <div aria-hidden="true" className="flex gap-1.5">
              {Array.from({ length: 8 }, (_, i) => (
                <span
                  className={`size-2 rounded-[1px] ${i % 3 === 0 ? "bg-honey" : "bg-moss/60"}`}
                  key={i}
                />
              ))}
            </div>
            <p className="text-xs text-[var(--ld-muted)]">
              © {new Date().getUTCFullYear()} BRB. Built with care. Shared in
              the open.
            </p>
            <p className="font-pixel text-[11px] text-[var(--ld-muted)]">
              Made by{" "}
              <a
                className="underline underline-offset-4"
                href="https://przknv.cc"
                rel="noreferrer"
                target="_blank"
              >
                pzk
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
