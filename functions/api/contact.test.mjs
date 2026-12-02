import assert from "node:assert/strict";
import test from "node:test";
import { onRequestPost } from "./contact.js";

const validForm = {
  name: "Test Sender",
  email: "sender@example.com",
  "project-type": "Website or landing page",
  message: "I would like to discuss a website project.",
  "cf-turnstile-response": "test-token",
  "bot-field": ""
};

function makeRequest(form, headers = {}) {
  return new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://example.test", ...headers },
    body: JSON.stringify(form)
  });
}

test("rejects cross-origin requests", async () => {
  const response = await onRequestPost({
    request: makeRequest(validForm, { Origin: "https://other.example" }),
    env: {}
  });
  assert.equal(response.status, 403);
});

test("rejects honeypot submissions", async () => {
  const response = await onRequestPost({
    request: makeRequest({ ...validForm, "bot-field": "spam" }),
    env: {}
  });
  assert.equal(response.status, 400);
});

test("reports missing mail configuration instead of success", async () => {
  const response = await onRequestPost({ request: makeRequest(validForm), env: {} });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, undefined);
});

test("delivers only after challenge verification succeeds", async (context) => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), options });
    if (String(url).includes("siteverify")) {
      return Response.json({ success: true });
    }
    return Response.json({ id: "email-test-id" });
  };
  context.after(() => { globalThis.fetch = originalFetch; });

  const response = await onRequestPost({
    request: makeRequest(validForm),
    env: {
      RESEND_API_KEY: "test-key",
      CONTACT_TO_EMAIL: "owner@example.com",
      CONTACT_FROM_EMAIL: "Portfolio <portfolio@example.com>",
      TURNSTILE_SECRET_KEY: "test-secret"
    }
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(requests.length, 2);
  assert.match(requests[1].options.headers.Authorization, /^Bearer /);
  assert.equal(JSON.parse(requests[1].options.body).to[0], "owner@example.com");
});

test("does not send email when Turnstile rejects the visitor", async (context) => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url) => {
    requests.push(String(url));
    return Response.json({ success: false });
  };
  context.after(() => { globalThis.fetch = originalFetch; });

  const response = await onRequestPost({
    request: makeRequest(validForm),
    env: {
      RESEND_API_KEY: "test-key",
      CONTACT_TO_EMAIL: "owner@example.com",
      CONTACT_FROM_EMAIL: "Portfolio <portfolio@example.com>",
      TURNSTILE_SECRET_KEY: "test-secret"
    }
  });
  assert.equal(response.status, 400);
  assert.equal(requests.length, 1);
});
