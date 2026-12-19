import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import { Route } from "../routes/login";

vi.mock("@tanstack/react-router", () => ({
  Link: "a",
  createFileRoute: () => (options: unknown) => ({ options }),
}));

it("switches contact methods and keeps login actions local", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  try {
    const Login = Route.options.component;
    if (!Login) {
      throw new Error("Missing login component");
    }
    await act(async () => {
      root.render(<Login />);
    });
    const click = async (label: string) => {
      const button = [...host.querySelectorAll("button")].find((item) =>
        item.textContent?.includes(label)
      );
      if (!button) {
        throw new Error(label);
      }
      await act(async () => {
        button.click();
      });
    };
    expect(host.querySelector("input")).toHaveAttribute("type", "tel");
    await click("Use email");
    const input = host.querySelector("input");
    if (!input) {
      throw new Error("Missing email input");
    }
    expect(input.type).toBe("email");
    input.value = "guest@example.com";
    await click("Send code");
    expect(host.querySelector('[role="status"]')).toHaveTextContent(
      "No details were sent"
    );
    await click("Use phone");
    expect(host.querySelector("input")).toHaveValue("");
    await click("Continue with GitHub");
    await click("Continue with Google");
    expect(request).not.toHaveBeenCalled();
  } finally {
    await act(async () => {
      root.unmount();
    });
    host.remove();
    vi.unstubAllGlobals();
  }
});
