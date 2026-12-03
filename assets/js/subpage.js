const response = await fetch("/assets/site-config.json");
if (!response.ok) throw new Error(`Could not load site configuration: ${response.status}`);
const config = await response.json();
document.querySelector("#current-year").textContent = new Date().getFullYear();

const email = config.links?.email || "";
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  document.querySelectorAll("[data-contact-email]").forEach((link) => {
    link.href = `mailto:${email}`;
    link.textContent = email;
    link.hidden = false;
  });
  const social = document.querySelector("#cv-social");
  if (social) social.textContent = email;
}

for (const [key, label] of [["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["whatsapp", "WhatsApp"]]) {
  const value = config.links?.[key];
  if (!value) continue;
  let url;
  try { url = new URL(value); }
  catch { continue; }
  if (!["https:", "http:"].includes(url.protocol)) continue;
  document.querySelectorAll(`#cv-social`).forEach((node) => {
    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    node.append(document.createTextNode(" · "), link);
  });
}

document.querySelectorAll('[data-whatsapp="general"]').forEach((link) => {
  try {
    const url = new URL(config.links?.whatsapp || "");
    if (!["https:", "http:"].includes(url.protocol)) throw new Error("WhatsApp URL must use HTTP or HTTPS.");
    link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent("Hi Sowrav, I found your portfolio and would like to discuss a project.")}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } catch {
    link.hidden = true;
  }
});

const themeButton = document.querySelector(".theme-toggle");
if (themeButton) {
  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0b0b0c" : "#fafaf9";
  }
  updateThemeButton();
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Theme remains selected for this visit. */ }
    updateThemeButton();
  });
}
