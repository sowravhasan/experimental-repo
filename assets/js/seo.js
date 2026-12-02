const response = await fetch("/assets/site-config.json");
if (!response.ok) throw new Error(`Could not load SEO configuration: ${response.status}`);
const config = await response.json();
const baseUrl = (config.baseUrl || window.location.origin).replace(/\/+$/, "");
const pathname = window.location.pathname;
const canonicalUrl = `${baseUrl}${pathname}`;
const imageUrl = `${baseUrl}${config.ogImage || "/assets/images/og-image.png"}`;

function setMeta(selector, attribute, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

setMeta('link[rel="canonical"]', "href", canonicalUrl);
setMeta('meta[property="og:url"]', "content", canonicalUrl);
setMeta('meta[property="og:image"]', "content", imageUrl);
setMeta('meta[name="twitter:image"]', "content", imageUrl);
setMeta('meta[property="og:image:alt"]', "content", `${config.name}, ${config.headline}`);
setMeta('meta[name="twitter:image:alt"]', "content", `${config.name}, ${config.headline}`);

const sameAs = ["linkedin", "github", "whatsapp"].map((key) => config.links?.[key]).filter((value) => {
  try { return ["http:", "https:"].includes(new URL(value).protocol); }
  catch { return false; }
});
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: config.name,
    url: `${baseUrl}/`,
    jobTitle: config.headline,
    description: config.description,
    address: { "@type": "PostalAddress", addressCountry: "BD" },
    sameAs
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: config.name,
    url: `${baseUrl}/`
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${config.name} | Web, AI & Automation`,
    url: `${baseUrl}/`,
    description: config.description,
    provider: { "@id": `${baseUrl}/#person` },
    areaServed: "Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceLocation: { "@type": "Place", name: config.location }
    }
  }
];
const schemaElement = document.querySelector("#site-schema");
if (schemaElement) schemaElement.textContent = JSON.stringify(schemas);

const socialLinks = [
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["whatsapp", "WhatsApp"]
];
document.querySelectorAll("#footer-social-links").forEach((container) => {
  const fragment = document.createDocumentFragment();
  for (const [key, label] of socialLinks) {
    let url;
    try { url = new URL(config.links?.[key] || ""); }
    catch { continue; }
    if (!["http:", "https:"].includes(url.protocol)) continue;
    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    fragment.append(link);
  }
  const email = config.links?.email || "";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const link = document.createElement("a");
    link.href = `mailto:${email}`;
    link.textContent = "Email";
    fragment.append(link);
  }
  container.replaceChildren(fragment);
  container.hidden = !container.childElementCount;
});

document.querySelectorAll("[data-contact-email]").forEach((link) => {
  const email = config.links?.email || "";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    link.href = `mailto:${email}`;
    link.textContent = email;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
});
