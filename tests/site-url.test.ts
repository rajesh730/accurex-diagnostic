import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSiteUrl } from "../src/lib/site-url.ts";

test("SITE_URL wins over the Vercel domain", () => {
  assert.equal(resolveSiteUrl({ SITE_URL: "https://example.com/", VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" }), "https://example.com");
});

test("adds https when the protocol is missing", () => {
  assert.equal(resolveSiteUrl({ SITE_URL: "example.com" }), "https://example.com");
  assert.equal(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" }), "https://x.vercel.app");
});

test("falls back to localhost, also when SITE_URL is empty", () => {
  assert.equal(resolveSiteUrl({}), "http://localhost:3000");
  assert.equal(resolveSiteUrl({ SITE_URL: " " }), "http://localhost:3000");
});
