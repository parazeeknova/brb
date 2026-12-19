import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { BrandIcon } from "@/components/brand-icon";
import { SignalHorizonScene } from "@/components/landing/pixel-scenes";
import { ArrowIcon, GitHubIcon, SparkleIcon } from "@/components/pixel-icons";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({
    meta: [
      { title: "Sign in · BRB" },
      { content: "noindex,follow", name: "robots" },
    ],
  }),
});

function Login() {
  return (
    <main className="brb-landing brb-workspace brb-login">
      <section className="login-panel">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
          <BrandIcon className="size-10" />
          BRB
        </Link>
        <LoginForm />
      </section>
      <aside aria-label="Assistant preview" className="login-scene">
        <SignalHorizonScene />
        <div className="login-phone">
          <div className="flex items-center justify-between px-2 text-xs font-semibold">
            9:41
            <span className="h-2 w-5 rounded-sm bg-current" />
          </div>
          <div className="mt-6 grid justify-items-center gap-1 font-semibold">
            <BrandIcon className="size-12" />
            BRB
          </div>
          <div className="mt-auto grid gap-2 text-sm leading-snug">
            <span className="font-pixel mb-2 text-center text-xs text-[var(--ld-muted)]">
              Today · 9:41 AM
            </span>
            <p className="bubble-bot">
              Morning! I found three new backend roles.
            </p>
            <p className="bubble-user">Which one fits best?</p>
            <p className="bubble-bot">
              The infrastructure role. Your Kafka migration is a good example
              for their interview.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-full border border-[var(--ld-line)] p-3 text-xs text-[var(--ld-muted)]">
            Ask BRB
            <SparkleIcon size={14} />
          </div>
        </div>
      </aside>
    </main>
  );
}

function LoginForm() {
  const [email, toggleEmail] = useState(false);
  const [preview, setPreview] = useState(false);
  return (
    <div className="login-form">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-[var(--ld-muted)]"
      >
        <ArrowIcon className="rotate-180" size={12} /> Back home
      </Link>
      <h1 className="ld-h2 mt-5">Welcome back.</h1>
      <p className="mt-3 mb-7 text-[var(--ld-muted)]">
        Pick up your job search where you left off.
      </p>
      <div className="grid gap-3">
        <button
          type="button"
          className="ld-btn w-full"
          onClick={() => setPreview(true)}
        >
          <GitHubIcon />
          Continue with GitHub
        </button>
        <button
          type="button"
          className="login-option"
          onClick={() => setPreview(true)}
        >
          <img width={18} height={18} src="/company-logos/google.svg" alt="" />
          Continue with Google
        </button>
      </div>
      <div className="login-divider">or get a code</div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setPreview(true);
        }}
      >
        <label className="grid gap-2 text-sm font-semibold">
          {email ? "Email address" : "Phone number"}
          <input
            className="login-input"
            key={email ? "email" : "tel"}
            type={email ? "email" : "tel"}
            autoComplete="off"
            placeholder={email ? "you@example.com" : "+1 (555) 000-0000"}
            required
          />
        </label>
        <button className="login-option mt-4" type="submit">
          Send code <ArrowIcon size={11} />
        </button>
      </form>
      <div className="mt-4 grid justify-items-center gap-4 text-center text-sm">
        <button
          type="button"
          className="ld-link"
          onClick={() => {
            toggleEmail(!email);
            setPreview(false);
          }}
        >
          Use {email ? "phone" : "email"} instead
        </button>
        <p role="status" className="text-xs text-[var(--ld-muted)]">
          {preview
            ? "Sign-in is coming soon. No details were sent."
            : "Preview only · Sign-in isn’t connected yet."}
        </p>
        <Link className="ld-link" to="/app">
          Explore as a guest
        </Link>
      </div>
    </div>
  );
}
