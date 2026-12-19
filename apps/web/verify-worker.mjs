import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

const origin = "https://brb.amemorymachine.cc";
const sha = process.env.GITHUB_SHA;
assert.ok(sha, "Missing GITHUB_SHA");
async function get(path) {
  const response = await fetch(origin + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, 200, path);
  return response.text();
}
async function verify() {
  const html = await get(`/?release=${sha}`);
  assert.ok(
    html.includes(`content="${sha}" name="brb:revision"`),
    "Unexpected production revision"
  );
  assert.ok(
    html.includes(`href="${origin}/" rel="canonical"`),
    "Missing homepage canonical"
  );
  const robots = await get("/robots.txt");
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  const xml = await get("/sitemap.xml");
  assert.ok(xml.includes(`<loc>${origin}/</loc>`));
  assert.ok(xml.includes(`<loc>${origin}/sources/ashby</loc>`));
  assert.ok(!xml.includes("jobs.amemorymachine.cc"));
  const path = "/sources/ashby?ref=ci&test=1";
  const legacy = await fetch(`https://jobs.amemorymachine.cc${path}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(legacy.status, 301);
  assert.equal(legacy.headers.get("location"), origin + path);
}
for (let attempt = 1; ; attempt++) {
  try {
    await verify();
    console.log("Verified production release", sha);
    break;
  } catch (error) {
    if (attempt >= 12) {
      throw error;
    }
    console.warn(error.message);
    await delay(10_000);
  }
}
