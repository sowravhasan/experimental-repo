const MAX_BODY_BYTES = 12_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedProjectTypes = new Set([
  "Website development and CMS",
  "AI solutions and integration",
  "Workflow automation",
  "Something else"
]);
const allowedBudgets = new Set([
  "Under $500",
  "$500 to $1,500",
  "$1,500 to $3,000",
  "Over $3,000",
  "Not sure yet"
]);
const allowedTimelines = new Set([
  "As soon as possible",
  "Within 1 month",
  "In 1 to 3 months",
  "Flexible"
]);

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function validField(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

export async function onRequestPost({ request, env }) {
  const requestOrigin = request.headers.get("Origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) {
    return jsonResponse(403, { error: "This form request was not accepted." });
  }
  if (!request.headers.get("Content-Type")?.includes("application/json")) {
    return jsonResponse(415, { error: "Please submit the form using the website." });
  }
  const declaredSize = Number(request.headers.get("Content-Length") || 0);
  if (declaredSize > MAX_BODY_BYTES) return jsonResponse(413, { error: "The message is too long to submit." });

  let form;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
      return jsonResponse(413, { error: "The message is too long to submit." });
    }
    form = JSON.parse(body);
  } catch {
    return jsonResponse(400, { error: "The form data could not be read. Please check the fields and try again." });
  }

  if (typeof form["bot-field"] === "string" && form["bot-field"].trim()) {
    return jsonResponse(400, { error: "This submission was not accepted." });
  }
  if (!validField(form.name, 100) || !validField(form.email, 200) || !emailPattern.test(form.email.trim())
      || !validField(form["project-type"], 80) || !allowedProjectTypes.has(form["project-type"])
      || !validField(form.budget, 40) || !allowedBudgets.has(form.budget)
      || !validField(form.timeline, 40) || !allowedTimelines.has(form.timeline)
      || !validField(form.message, 4000)) {
    return jsonResponse(400, { error: "Please check your name, email, project type, budget, timeline, and message." });
  }
  if (!validField(form["cf-turnstile-response"], 2048)) {
    return jsonResponse(400, { error: "Please complete the spam-protection check and try again." });
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL || !env.TURNSTILE_SECRET_KEY) {
    return jsonResponse(503, { error: "The contact form is not configured yet. Please use the direct email option." });
  }

  const verification = new FormData();
  verification.set("secret", env.TURNSTILE_SECRET_KEY);
  verification.set("response", form["cf-turnstile-response"]);
  const clientIp = request.headers.get("CF-Connecting-IP");
  if (clientIp) verification.set("remoteip", clientIp);

  let challenge;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: verification
    });
    challenge = await response.json();
    if (!response.ok || !challenge.success) {
      return jsonResponse(400, { error: "The spam-protection check expired or failed. Please try again." });
    }
  } catch (error) {
    console.error("Turnstile verification request failed:", error);
    return jsonResponse(502, { error: "Spam protection is temporarily unavailable. Please try again later." });
  }

  const emailText = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Project type: ${form["project-type"]}`,
    `Budget: ${form.budget}`,
    `Timeline: ${form.timeline}`,
    "",
    "Message:",
    form.message.trim()
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: form.email.trim(),
        subject: `Portfolio enquiry: ${form["project-type"]}`,
        text: emailText
      })
    });
    if (!response.ok) {
      console.error("Email provider rejected a contact submission:", response.status);
      return jsonResponse(502, { error: "Your message could not be delivered. Please try again or email me directly." });
    }
  } catch (error) {
    console.error("Email provider request failed:", error);
    return jsonResponse(502, { error: "Your message could not be delivered. Please try again or email me directly." });
  }

  return jsonResponse(200, { ok: true });
}
