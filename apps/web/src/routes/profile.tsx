import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef } from "react";

import { SignalHorizonScene } from "@/components/landing/pixel-scenes";
import { LearningCurve } from "@/components/pixel-diagrams";
import { PinIcon, SparkleIcon } from "@/components/pixel-icons";
import { useNavigation } from "@/components/site-shell";
import { SEARCH_PLAN } from "@/lib/pricing";

export const Route = createFileRoute("/profile")({
  component: Profile,
  head: () => ({
    meta: [
      { content: "noindex,follow", name: "robots" },
      { title: "BRB · Your profile" },
      {
        content:
          "Your BRB profile: plan usage, application stats, preferences and the experience BRB writes from.",
        name: "description",
      },
      { content: "BRB · Your profile", property: "og:title" },
      {
        content: "Plan, usage, stats and preferences for your BRB job search.",
        property: "og:description",
      },
      { content: "website", property: "og:type" },
      { content: "summary", name: "twitter:card" },
    ],
  }),
});

const USER = {
  email: "aarav@example.com",
  headline: "Backend engineer · Distributed systems",

  joined: "Joined Aug 2026",
  location: "Bengaluru, India",
  name: "Aarav Mehta",
};

const USAGE = [
  { l: "Application packs", max: SEARCH_PLAN.documentPacks, used: 24 },
  { l: "AI chat messages", max: SEARCH_PLAN.chatMessages, used: 110 },
  { l: "Autofill credits", max: SEARCH_PLAN.autofillCredits, used: 12 },
];

const WEEK = [
  { d: "Mon", v: 14 },
  { d: "Tue", v: 22 },
  { d: "Wed", v: 18 },
  { d: "Thu", v: 27 },
  { d: "Fri", v: 31 },
  { d: "Sat", v: 9 },
  { d: "Sun", v: 12 },
];

const FUNNEL = [
  { l: "Applied", v: 412 },
  { l: "Viewed", v: 186 },
  { l: "Replied", v: 54 },
  { l: "Interview", v: 17 },
  { l: "Offer", v: 2 },
];

const PREFS = [
  {
    k: "Target roles",
    v: ["Backend Engineer", "Platform Engineer", "Data Infra"],
  },
  { k: "Locations", v: ["Remote", "Bengaluru", "Berlin"] },
  { k: "Company stage", v: ["Seed", "Series A", "Series B"] },
  { k: "Work type", v: ["Full-time", "Contract"] },
];

const FACTS = [
  { k: "Expected salary", v: "₹32–40 LPA" },
  { k: "Notice period", v: "30 days" },
  { k: "Work authorization", v: "India · needs visa for EU" },
  { k: "Open to relocate", v: "Yes" },
];

const EXPERIENCE = [
  {
    note: "Cut p99 latency 40% on the payments ledger.",
    org: "Kestrel Pay",
    role: "Backend Engineer",
    when: "2024 – now",
  },
  {
    note: "Built a log processor handling 2M events a minute.",
    org: "Lumen Analytics",
    role: "Software Engineer",
    when: "2022 – 2024",
  },
];

const PROJECTS = [
  {
    d: "Rust event pipeline with exactly-once sinks",
    n: "streamsift",
    tag: "Rust · Kafka",
  },
  {
    d: "Postgres-backed job queue, 8k jobs/s",
    n: "tinyq",
    tag: "Go · Postgres",
  },
];

const SKILLS = [
  "Go",
  "Rust",
  "Postgres",
  "Kafka",
  "Kubernetes",
  "gRPC",
  "Redis",
  "Terraform",
];

function pixelMeterTone(i: number, on: number, cells: number): string {
  if (i >= on) {
    return "bg-muted";
  }
  if (i > cells * 0.8) {
    return "bg-honey";
  }
  return "bg-moss";
}

function PixelMeter({ used, max }: { used: number; max: number }) {
  const cells = 24;
  const on = Math.round((used / max) * cells);
  return (
    <div className="engraved flex gap-0.75 rounded-[0.5rem] p-1.5">
      {Array.from({ length: cells }, (_, i) => (
        <span
          key={i}
          className={`h-3 flex-1 ${pixelMeterTone(i, on, cells)}`}
        />
      ))}
    </div>
  );
}

function WeekChart() {
  const max = 32;
  return (
    <div className="flex h-40 items-end gap-2 sm:gap-3">
      {WEEK.map((w) => {
        const blocks = Math.round((w.v / max) * 10);
        return (
          <div key={w.d} className="flex flex-1 flex-col items-center gap-2">
            <span className="font-pixel text-muted-foreground text-[10px]">
              {w.v}
            </span>
            <div className="flex w-full flex-col-reverse gap-0.75">
              {Array.from({ length: blocks }, (_, i) => (
                <span
                  key={i}
                  className={`h-2 w-full ${i === blocks - 1 ? "bg-honey" : "bg-moss"}`}
                />
              ))}
            </div>
            <span className="font-pixel text-muted-foreground text-[10px]">
              {w.d}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Funnel() {
  const [head] = FUNNEL;
  const top = head === undefined ? 1 : head.v;
  return (
    <div className="space-y-3">
      {FUNNEL.map((f, i) => {
        const cells = Math.max(1, Math.round((f.v / top) * 30));
        return (
          <div
            key={f.l}
            className="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-3"
          >
            <span className="font-pixel text-xs">{f.l}</span>
            <div
              className="grid gap-0.5"
              style={{ gridTemplateColumns: "repeat(30,minmax(0,1fr))" }}
            >
              {Array.from({ length: cells }, (_, k) => (
                <span
                  key={k}
                  className={`h-3 min-w-0 flex-1 ${i >= 3 ? "bg-honey" : "bg-moss"}`}
                />
              ))}
            </div>
            <span className="font-pixel text-muted-foreground text-right text-xs">
              {f.v}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Card({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`glass min-w-0 rounded-[28px] p-5 sm:p-7 ${className}`}>
      <h2 className="text-lg">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Profile() {
  const { page } = useNavigation();
  const [notify, setNotify] = useState({
    autoSend: false,
    digest: true,
    replies: true,
  });
  const [user, setUser] = useState(USER);
  const [prefs, setPrefs] = useState(PREFS);
  const [facts, setFacts] = useState(FACTS);
  const editor = useRef<HTMLDialogElement>(null);
  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <div className="profile-shell min-w-0 px-4 pt-24 sm:px-8 lg:pt-4 lg:pl-3">
      <main className="mx-auto grid w-full max-w-5xl min-w-0 content-start gap-5 pb-12 lg:pt-2">
        <section className="glass overflow-hidden rounded-[30px]">
          <div className="profile-cover relative h-28 overflow-hidden sm:h-36">
            <SignalHorizonScene />
            <span className="font-pixel absolute top-5 left-6 text-xs tracking-widest text-white/90 uppercase">
              Sample profile
            </span>
          </div>
          <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">
            <div className="flex items-end justify-between gap-3">
              <span className="profile-avatar font-pixel -mt-11 grid size-22 place-items-center rounded-[26px] text-3xl">
                {initials}
              </span>
              <button
                type="button"
                className="btn-honey mt-4 rounded-full px-5 py-2.5 text-sm font-bold"
                onClick={() => {
                  editor.current?.querySelector("form")?.reset();
                  editor.current?.showModal();
                }}
              >
                Edit profile
              </button>
            </div>
            <h1 className="mt-3 text-2xl break-words sm:text-3xl">
              {user.name}
            </h1>
            <p className="mt-1 text-lg break-words">{user.headline}</p>
            <div className="text-muted-foreground mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <span className="flex items-center gap-2 [overflow-wrap:anywhere]">
                <PinIcon size={12} />
                {user.location}
              </span>
              <span className="break-all">{user.email}</span>
              <span>{user.joined}</span>
            </div>
          </div>
        </section>
        {page === "Overview" && (
          <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
            <Card title="Job preferences">
              <dl className="grid gap-5">
                {prefs.map(({ k, v }) => (
                  <div key={k}>
                    <dt className="text-muted-foreground mb-2 text-sm font-semibold">
                      {k}
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {v.map((value) => (
                        <span
                          key={value}
                          className="engraved max-w-full rounded-2xl px-3 py-1.5 text-sm font-semibold break-words"
                        >
                          {value}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
            <div className="grid content-start gap-5">
              <Card title="Availability">
                <dl className="divide-border divide-y">
                  {facts.map(({ k, v }) => (
                    <div
                      key={k}
                      className="flex justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0"
                    >
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="max-w-[60%] text-right font-bold break-words">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
              <Card title="Skills">
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="engraved rounded-xl px-3 py-1 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
        {page === "Activity" && (
          <div className="grid gap-5">
            {/* Usage */}
            <Card title="Example monthly usage">
              <div className="grid gap-6 md:grid-cols-3">
                {USAGE.map((u) => (
                  <div key={u.l}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold">{u.l}</span>
                      <span className="font-pixel text-muted-foreground text-xs">
                        {u.used.toLocaleString()} / {u.max.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-2">
                      <PixelMeter used={u.used} max={u.max} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { l: "Applications sent", n: "412" },
                { l: "Reply rate", n: "13%" },
                { l: "Interviews", n: "17" },
                { l: "Offers", n: "2" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-[1.4rem] p-5">
                  <p className="font-pixel text-moss text-3xl">{s.n}</p>
                  <p className="text-muted-foreground mt-2 text-sm">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <Card title="Applications this week">
                <WeekChart />
              </Card>
              <Card title="Application outcomes">
                <Funnel />
              </Card>
            </div>

            <Card title="Match quality over time">
              <LearningCurve />
              <p className="text-muted-foreground mt-3 text-sm">
                Qualified applications per run, tuned on your replies and
                rejections.
              </p>
            </Card>
          </div>
        )}
        {page === "Experience" && (
          <div className="grid gap-5 xl:grid-cols-2">
            {/* Experience */}

            <Card title="Work history">
              <ol className="space-y-4">
                {EXPERIENCE.map((e) => (
                  <li key={e.org} className="engraved rounded-[1.1rem] p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold">
                        {e.role} · {e.org}
                      </p>
                      <span className="font-pixel text-muted-foreground text-xs">
                        {e.when}
                      </span>
                    </div>
                    <p className="mt-2 flex gap-2 text-sm">
                      <SparkleIcon
                        size={12}
                        className="text-honey mt-1 shrink-0"
                      />
                      {e.note}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>
            <Card title="Projects">
              <div className="space-y-3">
                {PROJECTS.map((p) => (
                  <div
                    key={p.n}
                    className="engraved flex flex-wrap items-center justify-between gap-3 rounded-[1.1rem] p-4"
                  >
                    <div>
                      <p className="font-pixel text-sm">{p.n}</p>
                      <p className="text-muted-foreground mt-1 text-sm">
                        {p.d}
                      </p>
                    </div>
                    <span className="text-moss shrink-0 text-xs font-semibold">
                      {p.tag}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
        {page === "Settings" && (
          <div className="grid gap-5">
            {/* Settings */}
            <Card title="Notifications and drafts">
              <div className="grid gap-3">
                {(
                  [
                    [
                      "digest",
                      "Daily match digest",
                      "A short list every morning.",
                    ],
                    [
                      "replies",
                      "Reply alerts",
                      "Ping me when a company writes back.",
                    ],
                    [
                      "autoSend",
                      "Auto-send verified drafts",
                      "Skip my review for strong fits.",
                    ],
                  ] as const
                ).map(([k, t, d]) => (
                  <button
                    key={k}
                    onClick={() => setNotify((n) => ({ ...n, [k]: !n[k] }))}
                    aria-pressed={notify[k]}
                    className="engraved flex items-center justify-between gap-4 rounded-[1.1rem] p-4 text-left"
                  >
                    <span>
                      <span className="block text-sm font-bold">{t}</span>
                      <span className="text-muted-foreground mt-1 block text-xs">
                        {d}
                      </span>
                    </span>
                    <span
                      className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition-colors ${notify[k] ? "bg-moss justify-end" : "bg-muted justify-start"}`}
                    >
                      <span className="bg-background size-4 rounded-full" />
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-muted-foreground mt-4 text-sm">
                These switches only change the preview. No messages or
                applications are sent.
              </p>
            </Card>
            <Card title={`${SEARCH_PLAN.name} plan · Preview`}>
              <p className="mb-4">
                ${SEARCH_PLAN.priceUsd} per month at launch. Billing is not
                active.
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-bold">
                <a
                  className="btn-honey rounded-full px-4 py-3"
                  href="/#pricing"
                >
                  View plans
                </a>
                <Link className="engraved rounded-full px-4 py-3" to="/login">
                  Sign in
                </Link>
                <a
                  className="engraved rounded-full px-4 py-3"
                  download="brb-profile.json"
                  href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify({ experience: EXPERIENCE, facts, notify, prefs, projects: PROJECTS, skills: SKILLS, user }, null, 2))}`}
                >
                  Export profile
                </a>
              </div>
            </Card>
          </div>
        )}
      </main>
      <dialog
        ref={editor}
        className="profile-editor"
        aria-labelledby="editor-title"
      >
        <form
          method="dialog"
          onSubmit={(event) => {
            const data = new FormData(event.currentTarget);
            const field = (key: string) => String(data.get(key) ?? "").trim();
            setUser({
              ...user,
              email: field("email"),
              headline: field("headline"),
              location: field("location"),
              name: field("name"),
            });
            setPrefs(
              prefs.map(({ k }) => ({
                k,
                v: [
                  ...new Set(
                    field(k)
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  ),
                ],
              }))
            );
            setFacts(facts.map(({ k }) => ({ k, v: field(k) })));
          }}
        >
          <h2 id="editor-title" className="text-xl">
            Edit profile
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Changes stay in this preview until you reload or leave.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["name", "Name"],
                ["headline", "Headline"],
                ["email", "Email"],
                ["location", "Location"],
              ] as const
            ).map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  required
                  pattern={key === "email" ? undefined : ".*\\S.*"}
                  name={key}
                  type={key === "email" ? "email" : "text"}
                  defaultValue={user[key]}
                />
              </label>
            ))}
          </div>
          <h3 className="mt-6">Job preferences</h3>
          <p className="text-muted-foreground mb-3 text-sm">
            Separate multiple entries with commas.
          </p>
          <div className="grid gap-4">
            {prefs.map(({ k, v }) => (
              <label key={k}>
                {k}
                <input required name={k} defaultValue={v.join(", ")} />
              </label>
            ))}
          </div>
          <h3 className="mt-6 mb-3">Availability</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map(({ k, v }) => (
              <label key={k}>
                {k}
                <input required name={k} defaultValue={v} />
              </label>
            ))}
          </div>
          <div className="bg-background sticky bottom-0 flex justify-end gap-3 py-5 text-sm font-bold">
            <button
              type="button"
              className="glass rounded-full px-5 py-3"
              onClick={() => editor.current?.close()}
            >
              Cancel
            </button>
            <button className="btn-honey rounded-full px-5 py-3" type="submit">
              Save changes
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
