import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import { SiteShell } from "../components/site-shell";
import { Route } from "../routes/profile";

vi.mock("@tanstack/react-router", () => ({
  Link: "a",
  createFileRoute: () => (options: unknown) => ({ options }),
}));

it("keeps profile edits across sections and includes them in the local export", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const click = async (text: string) => {
    const button = [...host.querySelectorAll("button")].find((item) =>
      item.textContent?.includes(text)
    );
    if (!button) {
      throw new Error(text);
    }
    await act(async () => {
      button.click();
    });
  };
  try {
    const Profile = Route.options.component;
    if (!Profile) {
      throw new Error("Missing profile");
    }
    await act(async () => {
      root.render(
        <SiteShell path="/profile">
          <Profile />
        </SiteShell>
      );
    });
    const form = host.querySelector("form");
    const dialog = host.querySelector("dialog");
    const name = host.querySelector<HTMLInputElement>('input[name="name"]');
    if (!form || !name || !dialog) {
      throw new Error("Missing editor");
    }
    dialog.showModal = vi.fn();
    await click("Edit profile");
    expect(dialog.showModal).toHaveBeenCalledOnce();
    name.value = "Riya Patel";
    await act(async () => {
      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true })
      );
    });
    expect(host.querySelector("h1")).toHaveTextContent("Riya Patel");
    await click("Experience");
    expect(host).toHaveTextContent("Kestrel Pay");
    await click("Activity");
    expect(host).toHaveTextContent("Applications this week");
    await click("Settings");
    await click("Daily match digest");
    const href = host.querySelector("a[download]")?.getAttribute("href") ?? "";
    const snapshot = JSON.parse(
      decodeURIComponent(href.slice(href.indexOf(",") + 1))
    );
    expect(snapshot).toMatchObject({
      notify: { digest: false },
      user: { name: "Riya Patel" },
    });
    await click("Overview");
    expect(host).toHaveTextContent("Job preferences");
  } finally {
    await act(async () => {
      root.unmount();
    });
    host.remove();
    vi.unstubAllGlobals();
  }
});

it("keeps one sidebar and remembers the jobs tab across profile visits", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const visit = async (path: string) => {
    await act(async () => {
      root.render(
        <SiteShell path={path}>
          <main />
        </SiteShell>
      );
    });
  };
  try {
    await visit("/");
    const sidebar = host.querySelector("header");
    expect(sidebar).toHaveTextContent("Why BRB");
    await visit("/app");
    expect(host.querySelector("header")).toBe(sidebar);
    const jobs = [...host.querySelectorAll("nav button")].find(
      (button) => button.textContent === "Jobs"
    );
    if (!(jobs instanceof HTMLButtonElement)) {
      throw new Error("Missing Jobs button");
    }
    await act(async () => {
      jobs.click();
    });
    expect(jobs).toHaveAttribute("aria-current", "true");
    await visit("/profile");
    expect(host.querySelector("header")).toBe(sidebar);
    expect(sidebar).toHaveTextContent("Settings");
    await visit("/app");
    expect(host.querySelector("nav [aria-current]")).toHaveTextContent("Jobs");
    await visit("/login");
    expect(host.querySelector("header")).toBeNull();
  } finally {
    await act(async () => {
      root.unmount();
    });
    host.remove();
    vi.unstubAllGlobals();
  }
});
