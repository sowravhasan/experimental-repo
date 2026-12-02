import { projects, services, skillGroups, testimonials, engagementOptions, faqs } from "./content.js";

document.documentElement.classList.add("has-js");

const configResponse = await fetch("/assets/site-config.json");
if (!configResponse.ok) throw new Error(`Could not load site configuration: ${configResponse.status}`);
const config = await configResponse.json();

const projectGrid = document.querySelector("#project-grid");
const serviceGrid = document.querySelector("#service-grid");
const skillsList = document.querySelector("#skills-list");
let turnstileReady = false;

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  projectGrid.innerHTML = visibleProjects.map((project) => `
    <article class="project-card reveal">
      <a class="project-image-link" href="${project.href}" aria-label="View case study: ${project.title}">
        <img src="${project.image}" width="800" height="560" loading="lazy" decoding="async" alt="${project.alt}">
        <span class="project-open" aria-hidden="true">↗</span>
      </a>
      <div class="project-card-body">
        <div class="project-meta"><span>${project.categoryLabel}</span>${project.featured ? "<span>Client project</span>" : ""}</div>
        <h3><a href="${project.href}">${project.title}</a></h3>
        <p>${project.outcome}</p>
        <p class="project-role"><span>Role</span> ${project.role}</p>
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
      <p class="service-problem">${service.problem}</p>
      <p class="service-deliverable">${service.deliverable}</p>
      <p class="service-timeline"><span>Typical timeline</span>${service.timeline}</p>
      <a class="text-link" href="#contact" data-project-type="${service.type}">Discuss this <span aria-hidden="true">↗</span></a>
    </article>
  `).join("");
}

function renderTestimonials() {
  const approved = testimonials.filter((item) =>
    item.quote?.trim() && item.name?.trim() && item.role?.trim() && item.permissionToPublish === true
  );
  if (!approved.length) return;
  document.querySelector(".section-testimonials").hidden = false;
  document.querySelector("#testimonials-grid").innerHTML = approved.map((item) => `
    <figure class="testimonial-card">
      <blockquote>${item.quote}</blockquote>
      <figcaption><strong>${item.name}</strong><span>${item.role}</span></figcaption>
    </figure>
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

function renderEngagement() {
  document.querySelector("#engagement-options").innerHTML = engagementOptions.map((option) => `
    <article class="engagement-card">
      <h3>${option.title}</h3><p>${option.description}</p>
    </article>
  `).join("");
}

function renderFaqs() {
  document.querySelector("#faq-list").innerHTML = faqs.map((item) => `
    <details class="faq-item"><summary>${item.question}</summary><p>${item.answer}</p></details>
  `).join("");
}

function isValidExternalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function renderSocialLinks(root, includeEmail = false) {
  const definitions = [
    ["linkedin", "LinkedIn"],
    ["github", "GitHub"],
    ["whatsapp", "WhatsApp"]
  ];
  const fragment = document.createDocumentFragment();
  for (const [key, label] of definitions) {
    const url = config.links[key] || "";
    if (!isValidExternalUrl(url)) continue;
    const link = document.createElement("a");
    link.href = new URL(url).href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    fragment.append(link);
  }
  if (includeEmail && config.links.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.links.email)) {
    const link = document.createElement("a");
    link.href = `mailto:${config.links.email}`;
    link.textContent = "Email";
    fragment.prepend(link);
  }
  root.replaceChildren(fragment);
  root.hidden = !root.childElementCount;
}

function configureContact() {
  const email = config.links.email || "";
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const emailBlock = document.querySelector("#email-block");
  emailBlock.hidden = !emailIsValid;
  const fallback = document.querySelector("#form-email-fallback");
  fallback.hidden = !emailIsValid;
  if (emailIsValid) {
    const link = document.querySelector("#email-link");
    link.href = `mailto:${email}`;
    link.textContent = email;
    fallback.href = `mailto:${email}`;
  }

  renderSocialLinks(document.querySelector("#social-links"));
  renderSocialLinks(document.querySelector("#footer-social-links"), true);

  const booking = document.querySelector("#booking-link");
  if (isValidExternalUrl(config.links.booking || "")) {
    booking.href = config.links.booking;
    booking.hidden = false;
  }

  const availability = document.querySelector("#availability-content");
  const details = [config.availability?.status, config.timezone && `Timezone: ${config.timezone}`, config.availability?.responseTime && `Typical response: ${config.availability.responseTime}`].filter(Boolean);
  availability.textContent = details.join(" · ");
  availability.hidden = details.length === 0;

  const focus = config.features?.currentFocus;
  const focusSection = document.querySelector("#current-focus");
  if (focus?.enabled && focus.text?.trim()) {
    focusSection.hidden = false;
    focusSection.querySelector("[data-focus-text]").textContent = focus.text.trim();
  }

  const portrait = config.features?.portrait;
  const portraitSection = document.querySelector("#portrait-slot");
  if (portrait?.enabled && portrait.src && portrait.alt) {
    const image = document.createElement("img");
    image.src = portrait.src;
    image.alt = portrait.alt;
    image.width = 600;
    image.height = 700;
    image.loading = "lazy";
    image.decoding = "async";
    portraitSection.replaceChildren(image);
    portraitSection.hidden = false;
  }

  const projectType = document.querySelector("#project-type");
  document.querySelectorAll("[data-project-type]").forEach((link) => {
    link.addEventListener("click", () => { projectType.value = link.dataset.projectType; });
  });
}

function configureTurnstile() {
  const siteKey = config.turnstileSiteKey;
  const form = document.querySelector(".contact-form");
  const submit = form.querySelector('[type="submit"]');
  const feedback = form.querySelector(".form-feedback");
  if (!siteKey) {
    submit.disabled = true;
    feedback.textContent = "The secure contact form is not configured yet.";
    feedback.classList.add("is-error");
    return;
  }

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
        feedback.textContent = "Spam protection could not load. Please try again or email me directly.";
        feedback.classList.add("is-error");
      }
    });
  };
  script.onerror = () => {
    submit.disabled = true;
    feedback.textContent = "Spam protection could not load. Please try again or email me directly.";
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

let revealObserver;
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
renderServices();
renderSkills();
renderEngagement();
renderFaqs();
renderTestimonials();
configureContact();
configureTurnstile();
configureAnalytics();
observeReveals();

const aiFilter = document.querySelector('[data-filter="ai"]');
if (!projects.some((project) => project.category === "ai")) aiFilter.hidden = true;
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
  try { localStorage.setItem("portfolio-theme", next); } catch { /* The selected theme remains active until navigation. */ }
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
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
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
  if (!emailLink.href) return;
  const feedback = document.querySelector(".copy-feedback");
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    feedback.textContent = "Email copied.";
  } catch {
    feedback.textContent = "Copy unavailable. Select the email to copy it.";
  }
  window.setTimeout(() => { feedback.textContent = ""; }, 3000);
});

const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = contactForm.querySelector(".form-feedback");
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const submitButton = contactForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  contactForm.setAttribute("aria-busy", "true");
  feedback.className = "form-feedback";
  feedback.textContent = "Sending your message…";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData))
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Message could not be sent (${response.status}).`);
    contactForm.reset();
    turnstileReady = false;
    window.turnstile?.reset();
    feedback.classList.add("is-success");
    feedback.textContent = "Thanks for reaching out. Your message has been sent.";
  } catch (error) {
    console.error("Contact form submission failed:", error);
    feedback.classList.add("is-error");
    feedback.textContent = `${error.message} ${emailLink.href ? "You can also email me directly." : ""}`;
    turnstileReady = false;
    if (window.turnstile) window.turnstile.reset();
  } finally {
    contactForm.removeAttribute("aria-busy");
    submitButton.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
    submitButton.disabled = !turnstileReady || !config.turnstileSiteKey;
  }
});
