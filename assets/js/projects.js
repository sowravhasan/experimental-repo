import { projects } from "./content.js";
import { renderProjectNavigation, renderProjectSections } from "./project-page-content.js";
import { setThemeImageMode } from "./theme-images.js";

const projectIndex = document.querySelector(".project-index");
const projectDetails = document.querySelector(".project-details");
if (!projectIndex || !projectDetails) throw new Error("Project page containers are missing.");
if (!projectIndex.querySelector("a")) projectIndex.innerHTML = renderProjectNavigation(projects);
if (!projectDetails.querySelector("[data-project-section]")) projectDetails.innerHTML = renderProjectSections(projects);
setThemeImageMode(document.documentElement.dataset.theme === "dark", { immediate: true });

const configResponse = await fetch("/assets/site-config.json");
if (!configResponse.ok) throw new Error(`Could not load site configuration: ${configResponse.status}`);
const config = await configResponse.json();
document.documentElement.classList.add("has-js");
document.querySelector("#current-year").textContent = new Date().getFullYear();

const whatsapp = config.links?.whatsapp || "";
const defaultMessage = "Hi Sowrav, I found your portfolio and would like to discuss a project.";
function setWhatsAppLinks() {
  document.querySelectorAll('[data-whatsapp="general"], [data-whatsapp-project]').forEach((link) => {
    let url;
    try { url = new URL(whatsapp); }
    catch { link.hidden = true; return; }
    if (!["https:", "http:"].includes(url.protocol)) {
      link.hidden = true;
      return;
    }
    const message = link.dataset.whatsappProject
      ? `Hi Sowrav, I found your portfolio and would like to discuss a project like ${link.dataset.whatsappProject}.`
      : defaultMessage;
    link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function configureSocials() {
  const root = document.querySelector("#footer-social-links");
  const fragment = document.createDocumentFragment();
  for (const [key, label] of [["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["whatsapp", "WhatsApp"]]) {
    try {
      const url = new URL(config.links?.[key] || "");
      if (!["https:", "http:"].includes(url.protocol)) continue;
      const link = document.createElement("a");
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      fragment.append(link);
    } catch { /* Missing optional social links are not rendered. */ }
  }
  root.replaceChildren(fragment);
  root.hidden = !root.childElementCount;
}

setWhatsAppLinks();
configureSocials();

const themeButton = document.querySelector(".theme-toggle");
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0b0b0c" : "#fafaf9";
}
updateThemeButton();
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  setThemeImageMode(next === "dark");
  try { localStorage.setItem("portfolio-theme", next); } catch { /* Theme remains selected for this visit. */ }
  updateThemeButton();
});

const sections = [...document.querySelectorAll("[data-project-section]")];
const navigationLinks = [...document.querySelectorAll(".project-index a")];
if ("IntersectionObserver" in window) {
  const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => projectObserver.observe(section));
}

const lightbox = document.querySelector("#image-lightbox");
const lightboxImage = lightbox.querySelector("img");
let opener;
document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    opener = button;
    const image = button.querySelector("img");
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  opener?.focus();
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const revealItems = document.querySelectorAll(".project-detail.reveal");
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((section) => section.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  revealItems.forEach((section) => revealObserver.observe(section));
}
