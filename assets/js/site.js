import { projects, services, skillGroups, faqs } from "./content.js";
import { skillIcons } from "./skill-icons.js";
import { projectPicture } from "./project-page-content.js";
import { setThemeImageMode } from "./theme-images.js";

let config;
let email = "";
let validEmail = false;
let whatsappUrl = "";
const defaultWhatsAppMessage = "Hi Sowrav, I found your portfolio and would like to discuss a project.";
const projectGrid = document.querySelector("#project-grid");
const serviceGrid = document.querySelector("#service-grid");
const skillsList = document.querySelector("#skills-list");
const form = document.querySelector(".contact-form");
let revealObserver;
let turnstileReady = false;

function isHttpUrl(value) {
  try { return ["https:", "http:"].includes(new URL(value).protocol); }
  catch { return false; }
}

function whatsappHref(message = defaultWhatsAppMessage) {
  if (!isHttpUrl(whatsappUrl)) return "";
  const url = new URL(whatsappUrl);
  return `${url.origin}${url.pathname}?text=${encodeURIComponent(message)}`;
}

function configureWhatsApp() {
  const href = whatsappHref();
  document.querySelectorAll('[data-whatsapp="general"]').forEach((link) => {
    if (href) {
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.hidden = true;
    }
  });
  document.querySelectorAll("[data-whatsapp-project]").forEach((link) => {
    const message = `Hi Sowrav, I found your portfolio and would like to discuss a project like ${link.dataset.whatsappProject}.`;
    const projectHref = whatsappHref(message);
    if (projectHref) {
      link.href = projectHref;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.hidden = true;
    }
  });
}

function configureSocialLinks(root, includeEmail = false) {
  const definitions = [
    ["linkedin", "LinkedIn"],
    ["instagram", "Instagram"],
    ["whatsapp", "WhatsApp"]
  ];
  const fragment = document.createDocumentFragment();
  for (const [key, label] of definitions) {
    const url = config.links?.[key] || "";
    if (!isHttpUrl(url)) continue;
    const link = document.createElement("a");
    link.href = new URL(url).href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    fragment.append(link);
  }
  if (includeEmail && validEmail) {
    const link = document.createElement("a");
    link.href = `mailto:${email}`;
    link.textContent = "Email";
    fragment.prepend(link);
  }
  root.replaceChildren(fragment);
  root.hidden = !root.childElementCount;
}

function renderProjects(filter = "all") {
  const visible = projects.filter((project) => filter === "all" || project.category === filter);
  projectGrid.innerHTML = visible.map((project) => `
    <article class="project-card reveal">
      <a class="project-image-link" href="/projects/#${project.slug}" aria-label="View project details: ${project.title}">
        ${projectPicture(project, "(max-width: 600px) 100vw, 50vw")}
        <span class="project-open" aria-hidden="true">↗</span>
      </a>
      <div class="project-card-body">
        <div class="project-meta"><span>${project.categoryLabel}</span></div>
        <h3><a href="/projects/#${project.slug}">${project.title}</a></h3>
        <p>${project.cardLine}</p>
        <ul class="tag-list" aria-label="Project categories">${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
        <a class="button button-small button-outline project-visit" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="View live project: ${project.title}">View live project <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `).join("");
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    projectGrid.querySelectorAll(".project-image-link").forEach((link) => {
      link.addEventListener("pointermove", (event) => {
        const bounds = link.getBoundingClientRect();
        link.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
        link.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
      });
    });
  }
  observeReveals(projectGrid);
}

function renderServices() {
  serviceGrid.innerHTML = services.map((service) => `
    <article class="service-card reveal">
      <span class="service-number">${service.number}</span>
      <h3>${service.title}</h3>
      <p class="service-problem">${service.problem}</p>
      <p class="service-deliverable">${service.deliverable}</p>
      <ul class="service-includes">${service.includes.map((item) => `<li>${item}</li>`).join("")}</ul>
      <p class="service-timeline"><span>Typical timeline</span>${service.timeline}</p>
      <a class="text-link" href="#contact" data-project-type="${service.type}">Discuss this <span aria-hidden="true">↗</span></a>
    </article>
  `).join("");
  serviceGrid.querySelectorAll("[data-project-type]").forEach((link) => {
    link.addEventListener("click", () => {
      form.elements.namedItem("project-type").value = link.dataset.projectType;
    });
  });
  configureWhatsApp();
  observeReveals(serviceGrid);
}

function renderSkills() {
  skillsList.innerHTML = skillGroups.map((group) => `
    <div class="skill-group reveal">
      <h3><svg viewBox="0 0 24 24" aria-hidden="true">${skillIcons[group.icon]}</svg>${group.title}</h3>
      <ul class="tag-list">${group.items.map((skill) => `<li>${skill}</li>`).join("")}</ul>
    </div>
  `).join("");
}

function renderFaqs() {
  document.querySelector("#faq-list").innerHTML = faqs.map((item) => `
    <details class="faq-item"><summary>${item.question}</summary><p>${item.answer}</p></details>
  `).join("");
}

function configureContact() {
  document.querySelector("#availability-content").textContent = config.availability?.status || "Available for new projects";
  const portrait = config.features?.portrait;
  const portraitFigure = document.querySelector("#about-portrait");
  if (portrait?.enabled && portrait.src?.trim()) {
    const image = portraitFigure.querySelector("img");
    const picture = image.parentElement;
    const lightSource = picture.querySelector('source[data-theme-source="light"]');
    const darkSource = picture.querySelector('source[data-theme-source="dark"]');
    lightSource.srcset = portrait.src.trim();
    image.dataset.themeLightSrc = portrait.src.trim();
    image.src = portrait.src.trim();
    image.alt = portrait.alt?.trim() || "Portrait of Sowrav Hasan";
    if (portrait.darkSrc?.trim()) {
      darkSource.srcset = portrait.darkSrc.trim();
      image.dataset.themeDarkSrc = portrait.darkSrc.trim();
    } else {
      darkSource.remove();
    }
    portraitFigure.hidden = false;
  }
  const emailBlock = document.querySelector("#email-block");
  const fallback = document.querySelector("#form-email-fallback");
  emailBlock.hidden = !validEmail;
  fallback.hidden = !validEmail;
  if (validEmail) {
    const emailLink = document.querySelector("#email-link");
    emailLink.href = `mailto:${email}`;
    emailLink.textContent = email;
    fallback.href = `mailto:${email}`;
  } else {
    document.querySelector("#form-fallback-copy").hidden = true;
  }

  configureSocialLinks(document.querySelector("#social-links"));
  configureSocialLinks(document.querySelector("#footer-social-links"));

  const focus = config.features?.currentFocus;
  if (focus?.enabled && focus.text?.trim()) {
    const focusSection = document.querySelector("#current-focus");
    focusSection.hidden = false;
    focusSection.querySelector("[data-focus-text]").textContent = focus.text.trim();
  }

  const verification = document.querySelector('meta[name="google-site-verification"]');
  if (config.searchConsoleVerification?.trim()) verification.content = config.searchConsoleVerification.trim();
}

function updateLocalTime() {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: config.timezone || "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date());
  const responseTime = config.availability?.responseTime;
  document.querySelector("#footer-response-time").textContent = responseTime
    ? `I usually reply within ${responseTime}.`
    : "I’ll reply as soon as I can.";
  document.querySelector("#local-time").textContent = [
    `Based in Bangladesh, local time ${time} (UTC+6)`,
    responseTime && `Usually replies within ${responseTime}`
  ].filter(Boolean).join(" · ");
}

function configureTurnstile() {
  const siteKey = config.turnstileSiteKey?.trim();
  if (!siteKey) return;
  const submit = form.querySelector('[type="submit"]');
  const feedback = form.querySelector(".form-feedback");
  submit.disabled = true;
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.async = true;
  script.defer = true;
  script.onload = () => {
    window.turnstile.render("#turnstile-widget", {
      sitekey: siteKey,
      callback: () => { turnstileReady = true; submit.disabled = false; },
      "expired-callback": () => { turnstileReady = false; submit.disabled = true; },
      "error-callback": () => {
        turnstileReady = false;
        submit.disabled = true;
        feedback.textContent = "Spam protection could not load. Please use the email fallback.";
        feedback.classList.add("is-error");
      }
    });
  };
  script.onerror = () => {
    submit.disabled = true;
    feedback.textContent = "Spam protection could not load. Please use the email fallback.";
    feedback.classList.add("is-error");
  };
  document.head.append(script);
}

function configureAnalytics() {
  const banner = document.querySelector("#consent-banner");
  const domain = config.analytics?.provider === "plausible" ? config.analytics.domain?.trim() : "";
  if (!domain) return;
  const key = "portfolio-analytics-consent";
  try {
    if (!localStorage.getItem(key)) banner.hidden = false;
  } catch {
    return;
  }
  banner.querySelectorAll("[data-consent]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.consent;
      try { localStorage.setItem(key, choice); } catch { banner.hidden = true; return; }
      banner.hidden = true;
      if (choice !== "accept" || document.querySelector('script[data-analytics="plausible"]')) return;
      const script = document.createElement("script");
      script.defer = true;
      script.dataset.domain = domain;
      script.dataset.analytics = "plausible";
      script.src = "https://plausible.io/js/script.js";
      document.head.append(script);
    });
  });
}

function observeReveals(root = document) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    root.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -32px 0px" });
  }
  root.querySelectorAll(".reveal:not(.is-visible)").forEach((item) => revealObserver.observe(item));
}

renderProjects();
setThemeImageMode(document.documentElement.dataset.theme === "dark", { immediate: true });
const configResponse = await fetch("/assets/site-config.json");
if (!configResponse.ok) throw new Error(`Could not load site configuration: ${configResponse.status}`);
config = await configResponse.json();
email = config.links?.email || "";
validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
whatsappUrl = config.links?.whatsapp || "";
document.documentElement.classList.add("has-js");
renderServices();
renderSkills();
renderFaqs();
configureWhatsApp();
configureContact();
setThemeImageMode(document.documentElement.dataset.theme === "dark", { immediate: true });
configureTurnstile();
configureAnalytics();
updateLocalTime();
window.setInterval(updateLocalTime, 60_000);
observeReveals();

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(button.dataset.filter);
  });
});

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
  try { localStorage.setItem("portfolio-theme", next); } catch { /* The selected theme remains active until navigation. */ }
  updateThemeButton();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
function closeMenu(returnFocus = false) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  if (open) window.setTimeout(() => {
    if (primaryNav.classList.contains("is-open")) primaryNav.querySelector("a")?.focus();
  }, 0);
});
primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu(true);
  if (event.key !== "Tab" || menuToggle.getAttribute("aria-expanded") !== "true") return;
  const focusable = [menuToggle, ...primaryNav.querySelectorAll("a[href]:not([hidden])")];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || !focusable.includes(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !focusable.includes(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const links = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
      if (!links.some((link) => link.hash === `#${entry.target.id}`)) return;
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

const header = document.querySelector(".site-header");
const heroVisual = document.querySelector(".hero-art");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let previousScroll = window.scrollY;
window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  header.classList.toggle("is-hidden", currentScroll > previousScroll && currentScroll > 180);
  if (currentScroll < 80 || currentScroll < previousScroll) header.classList.remove("is-hidden");
  previousScroll = currentScroll;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector("#scroll-progress").style.transform = `scaleX(${scrollable > 0 ? currentScroll / scrollable : 0})`;
  if (!reducedMotion && heroVisual && currentScroll < window.innerHeight) {
    heroVisual.style.setProperty("--parallax-offset", `${Math.max(-14, -currentScroll * 0.035)}px`);
  }
}, { passive: true });

if (!reducedMotion && heroVisual && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty("--tilt-x", `${-y * 2}deg`);
    heroVisual.style.setProperty("--tilt-y", `${x * 2}deg`);
  });
  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.removeProperty("--tilt-x");
    heroVisual.style.removeProperty("--tilt-y");
  });
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector(".copy-email").addEventListener("click", async () => {
  if (!validEmail) return;
  const feedback = document.querySelector(".copy-feedback");
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = "Copied";
  } catch {
    feedback.textContent = "Copy unavailable. Select the email address to copy it.";
  }
  window.setTimeout(() => { feedback.textContent = ""; }, 3000);
});

function openMailFallback() {
  if (!validEmail) return false;
  const values = new FormData(form);
  const subject = `Portfolio enquiry: ${values.get("project-type")}`;
  const body = [
    `Name: ${values.get("name")}`,
    `Email: ${values.get("email")}`,
    `Project type: ${values.get("project-type")}`,
    `Budget: ${values.get("budget")}`,
    `Timeline: ${values.get("timeline")}`,
    "",
    "Message:",
    values.get("message")
  ].join("\n");
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return true;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = form.querySelector(".form-feedback");
  if (!form.reportValidity()) return;
  if (!config.turnstileSiteKey?.trim()) {
    feedback.className = "form-feedback is-error";
    feedback.textContent = openMailFallback()
      ? "The secure form is not configured. Your email app should open with your message."
      : "The secure form is not configured. Please contact me through WhatsApp.";
    return;
  }
  if (!turnstileReady) {
    feedback.className = "form-feedback is-error";
    feedback.textContent = "Please complete the spam-protection check before sending.";
    return;
  }

  const submit = form.querySelector('[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Sending message...";
  form.setAttribute("aria-busy", "true");
  feedback.className = "form-feedback";
  feedback.textContent = "Sending your message...";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Message could not be sent (${response.status}).`);
    form.reset();
    window.turnstile?.reset();
    feedback.classList.add("is-success");
    feedback.textContent = "Thanks for reaching out. Your message has been sent.";
  } catch (error) {
    console.error("Contact form submission failed:", error);
    feedback.classList.add("is-error");
    feedback.textContent = `${error.message} ${validEmail ? "Use the email link below to send your message instead." : ""}`;
    window.turnstile?.reset();
  } finally {
    turnstileReady = false;
    form.removeAttribute("aria-busy");
    submit.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
    submit.disabled = false;
  }
});
