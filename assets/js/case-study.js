import { caseStudies } from "./content.js";

const slug = window.location.pathname.split("/").filter(Boolean).pop();
const study = caseStudies[slug];
const root = document.querySelector("#case-study");

if (!study) {
  window.location.replace("/404.html");
} else {
  document.title = `${study.title} | Case Study | Sowrav Hasan`;
  root.innerHTML = `
    <header class="case-hero">
      <p class="eyebrow">${study.category}</p>
      <h1>${study.title}</h1>
      <p class="case-summary">${study.summary}</p>
    </header>
    <img class="case-cover" src="${study.image}" width="1200" height="600" fetchpriority="high" decoding="async" alt="${study.imageAlt}">
    <section class="case-section case-context"><h2>Context</h2><p>${study.context}</p></section>
    <section class="case-section"><h2>The problem</h2><p>${study.problem}</p></section>
    <section class="case-screenshots" aria-labelledby="screenshots-title">
      <h2 id="screenshots-title">Screenshots</h2>
      ${(study.screenshots || []).length
        ? `<div class="case-gallery">${study.screenshots.map((shot) => `<figure><img src="${shot.src}" width="900" height="620" loading="lazy" decoding="async" alt="${shot.alt}"><figcaption>${shot.caption || ""}</figcaption></figure>`).join("")}</div>`
        : `<p class="article-placeholder">${study.screenshotNote || "Project screenshots are not included in this case study."}</p>`}
    </section>
    <div class="case-body">
      <aside class="case-facts">
        <h2>Project details</h2>
        <ul class="tag-list">${study.stack.length
          ? study.stack.map((item) => `<li>${item}</li>`).join("")
          : "<li>Technology details were not supplied.</li>"}</ul>
        <a class="text-link" href="/#contact">Discuss a similar project <span aria-hidden="true">↗</span></a>
      </aside>
      <div class="case-content">
        <section class="case-section"><h2>My role</h2><p>${study.role}</p></section>
        <section class="case-section"><h2>The approach</h2><ul>${study.approach.map((item) => `<li>${item}</li>`).join("")}</ul></section>
        <section class="case-section"><h2>The result</h2><p>${study.result}</p></section>
        <section class="case-section"><h2>What I learned</h2><p>${study.lesson}</p></section>
        <p class="case-back"><a class="text-link" href="/#work">Back to selected work <span aria-hidden="true">↗</span></a></p>
      </div>
    </div>`;
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
const themeButton = document.querySelector(".theme-toggle");
document.querySelector(".header-inner").insertBefore(themeButton, document.querySelector(".menu-toggle"));
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0b0b0c" : "#fafaf9";
}
updateThemeButton();
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("portfolio-theme", next); } catch (_) { /* Theme remains available for this visit. */ }
  updateThemeButton();
});
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
});
