import { projects, services, skillGroups, testimonials } from "./content.js";

document.documentElement.classList.add("has-js");

const projectGrid = document.querySelector("#project-grid");
const serviceGrid = document.querySelector("#service-grid");
const skillsList = document.querySelector("#skills-list");

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  projectGrid.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card reveal" style="--card-index:${index}">
      <a class="project-image-link" href="${project.href}" aria-label="View case study: ${project.title}">
        <img src="${project.image}" width="800" height="560" loading="lazy" decoding="async" alt="${project.alt}">
        <span class="project-open" aria-hidden="true">↗</span>
      </a>
      <div class="project-card-body">
        <div class="project-meta"><span>${project.categoryLabel}</span>${project.featured ? "<span>Client project</span>" : ""}</div>
        <h3><a href="${project.href}">${project.title}</a></h3>
        <p>${project.description}</p>
        <ul class="tag-list" aria-label="Technologies">${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
      </div>
    </article>
  `).join("");
  observeReveals(projectGrid);
}

function renderServices() {
  serviceGrid.innerHTML = services.map((service) => `
    <article class="service-card reveal">
      <span class="service-number">${service.number}</span>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <p class="service-deliverable">${service.deliverable}</p>
      <a class="text-link" href="#contact">Discuss this <span aria-hidden="true">↗</span></a>
    </article>
  `).join("");
}

function renderSkills() {
  skillsList.innerHTML = skillGroups.map((group) => `
    <div class="skill-group reveal">
      <h3>${group.title}</h3>
      <ul class="tag-list">${group.items.map((skill) => `<li>${skill}</li>`).join("")}</ul>
    </div>
  `).join("");
}

function renderTestimonials() {
  if (!testimonials.length) return;
  const section = document.querySelector(".section-testimonials");
  section.hidden = false;
  document.querySelector("#testimonials-grid").innerHTML = testimonials.map((item) => `
    <figure class="testimonial-card">
      <blockquote>${item.quote}</blockquote>
      <figcaption><strong>${item.name}</strong>${item.role ? `<span>${item.role}</span>` : ""}</figcaption>
    </figure>
  `).join("");
}

let revealObserver;
function observeReveals(root = document) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    return;
  }
  if (!("IntersectionObserver" in window)) {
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
renderServices();
renderSkills();
renderTestimonials();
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
  try { localStorage.setItem("portfolio-theme", next); } catch (_) { /* Theme remains available for this visit. */ }
  updateThemeButton();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
});
primaryNav.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.primary-nav a[href^="#"]').forEach((link) => {
          const current = link.hash === `#${entry.target.id}`;
          if (current) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();

const emailLink = document.querySelector("#email-link");
document.querySelector(".copy-email").addEventListener("click", async () => {
  const email = emailLink.textContent.trim();
  const feedback = document.querySelector(".copy-feedback");
  if (email.includes("[PLACEHOLDER]")) {
    feedback.textContent = "Add your email address first.";
    return;
  }
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = "Email copied.";
  } catch (_) {
    feedback.textContent = "Copy unavailable. Select the email to copy it.";
  }
  window.setTimeout(() => { feedback.textContent = ""; }, 3000);
});

const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = contactForm.querySelector(".form-feedback");
  if (!contactForm.reportValidity()) return;
  const honeypot = contactForm.elements.namedItem("bot-field");
  if (honeypot.value.trim()) return;
  const submitButton = contactForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  feedback.className = "form-feedback";
  feedback.textContent = "Sending your message…";
  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
      body: new URLSearchParams(new FormData(contactForm)).toString()
    });
    if (!response.ok) throw new Error(`Form submission returned ${response.status}`);
    contactForm.reset();
    feedback.classList.add("is-success");
    feedback.textContent = "Thanks for reaching out. Your message has been sent.";
  } catch (error) {
    console.error("Contact form submission failed:", error);
    feedback.classList.add("is-error");
    feedback.textContent = "Your message could not be sent. Please email me directly instead.";
  } finally {
    submitButton.disabled = false;
  }
});

const consentBanner = document.querySelector("#consent-banner");
const consentKey = "portfolio-analytics-consent";
try {
  if (!localStorage.getItem(consentKey)) consentBanner.hidden = false;
} catch (_) { /* Analytics remains disabled when storage is unavailable. */ }
consentBanner.querySelectorAll("[data-consent]").forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.consent;
    try { localStorage.setItem(consentKey, choice); } catch (_) { /* The preference applies for this visit. */ }
    consentBanner.hidden = true;
    if (choice === "accept") {
      window.dispatchEvent(new CustomEvent("portfolio:analytics-consent"));
      // Add a consent-gated analytics script here after configuring the provider URL.
    }
  });
});
