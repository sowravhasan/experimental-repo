import { access, cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects, services, skillGroups, faqs } from "../assets/js/content.js";
import { projectPicture, renderProjectNavigation, renderProjectSections } from "../assets/js/project-page-content.js";
import { skillIcons } from "../assets/js/skill-icons.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const config = JSON.parse(await readFile(path.join(root, "assets/site-config.json"), "utf8"));
const baseUrl = config.baseUrl.replace(/\/+$/, "");
const parsedBaseUrl = new URL(baseUrl);

if (parsedBaseUrl.protocol !== "https:" || parsedBaseUrl.origin !== baseUrl) {
  throw new Error("site-config.json baseUrl must be an HTTPS origin without a trailing path.");
}
const configuredOgUrl = new URL(config.ogImage || "/assets/images/og/og-image.jpg", `${baseUrl}/`);
if (configuredOgUrl.origin !== baseUrl) {
  throw new Error("site-config.json ogImage must use the configured site origin.");
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("'", "&#39;");
}

function renderProjectCards() {
  return projects.map((project) => `
    <article class="project-card reveal">
      <a class="project-image-link" href="/projects/#${project.slug}" aria-label="View project details: ${escapeHtml(project.title)}">
        ${projectPicture(project, "(max-width: 600px) 100vw, 50vw")}
        <span class="project-open" aria-hidden="true">↗</span>
      </a>
      <div class="project-card-body">
        <div class="project-meta"><span>${escapeHtml(project.categoryLabel)}</span></div>
        <h3><a href="/projects/#${project.slug}">${escapeHtml(project.title)}</a></h3>
        <p>${escapeHtml(project.cardLine)}</p>
        <ul class="tag-list" aria-label="Project categories">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
        <a class="button button-small button-outline project-visit" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View live project: ${escapeHtml(project.title)}">View live project <span aria-hidden="true">↗</span></a>
      </div>
    </article>`).join("\n");
}

function renderServiceCards() {
  return services.map((service) => `
    <article class="service-card reveal">
      <span class="service-number">${escapeHtml(service.number)}</span>
      <h3>${escapeHtml(service.title)}</h3>
      <p class="service-problem">${escapeHtml(service.problem)}</p>
      <p class="service-deliverable">${escapeHtml(service.deliverable)}</p>
      <ul class="service-includes">${service.includes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p class="service-timeline"><span>Typical timeline</span>${escapeHtml(service.timeline)}</p>
      <a class="text-link" href="#contact" data-project-type="${escapeHtml(service.type)}">Discuss this <span aria-hidden="true">↗</span></a>
    </article>`).join("");
}

function renderSkillGroups() {
  return skillGroups.map((group) => `
    <div class="skill-group reveal">
      <h3><svg viewBox="0 0 24 24" aria-hidden="true">${skillIcons[group.icon]}</svg>${escapeHtml(group.title)}</h3>
      <ul class="tag-list">${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul>
    </div>`).join("");
}

function renderFaqItems() {
  return faqs.map((item) => `
    <details class="faq-item">
      <summary>${escapeHtml(item.question)}</summary>
      <p>${escapeHtml(item.answer)}</p>
    </details>`).join("");
}

const personId = `${baseUrl}/#person`;
const configuredPortraitUrl = config.features?.portrait?.enabled && config.features.portrait.src
  ? new URL(config.features.portrait.src, `${baseUrl}/`)
  : null;
if (configuredPortraitUrl && configuredPortraitUrl.origin !== baseUrl) {
  throw new Error("site-config.json portrait src must use the configured site origin.");
}
const personImageUrl = configuredPortraitUrl?.href || configuredOgUrl.href;
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: config.name,
  jobTitle: config.headline.split("|").map((role) => role.trim()).join(", "),
  url: `${baseUrl}/`,
  image: personImageUrl,
  description: config.description,
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  sameAs: [config.links?.linkedin, config.links?.instagram].filter(Boolean),
  knowsAbout: ["Web development", "WordPress and Elementor", "AI integration", "Workflow automation", "Analytics and SEO"]
};
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  name: config.name,
  url: `${baseUrl}/`,
  inLanguage: "en",
  publisher: { "@id": personId }
};
const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${baseUrl}/#professional-service`,
  name: config.name,
  url: `${baseUrl}/`,
  description: config.description,
  image: personImageUrl,
  provider: { "@id": personId },
  serviceType: services.map((service) => service.title),
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  areaServed: { "@type": "Place", name: "Worldwide" }
};
const breadcrumbPages = { "/projects/": "Projects", "/cv/": "CV", "/privacy/": "Privacy Policy" };

function breadcrumbSchema(pathname) {
  const pageName = breadcrumbPages[pathname];
  if (!pageName) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: pageName, item: `${baseUrl}${pathname}` }
    ]
  };
}

function getSchemas(pathname) {
  const schemas = [personSchema, websiteSchema];
  if (pathname === "/") {
    schemas.push(professionalServiceSchema);
  }
  if (pathname === "/" || pathname === "/cv/") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${baseUrl}${pathname}`,
      mainEntity: { "@id": personId }
    });
  }
  if (pathname === "/projects/") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${baseUrl}/projects/#collection`,
      url: `${baseUrl}/projects/`,
      name: "Web development projects",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": `${baseUrl}/projects/#${project.slug}` }
        }))
      }
    });
    const crumbs = breadcrumbSchema(pathname);
    const works = projects.map((project) => ({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${baseUrl}/projects/#${project.slug}`,
      name: project.title,
      description: project.overview,
      url: `${baseUrl}/projects/#${project.slug}`,
      image: `${baseUrl}${project.image}`,
      sameAs: project.liveUrl,
      keywords: project.tags.join(", "),
      isPartOf: { "@id": `${baseUrl}/projects/#collection` },
      author: { "@id": personId }
    }));
    return [...schemas, crumbs, ...works];
  }
  if (pathname === "/privacy/" || pathname === "/404.html") {
    schemas.push({ "@context": "https://schema.org", "@type": "WebPage", url: `${baseUrl}${pathname}` });
  }
  const crumbs = breadcrumbSchema(pathname);
  if (crumbs) schemas.push(crumbs);
  return schemas;
}

async function findHtml(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findHtml(target));
    else if (entry.name.endsWith(".html")) files.push(target);
  }
  return files;
}

function pagePath(file) {
  const relative = path.relative(output, file).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

function imageForPage(pathname) {
  if (pathname === "/projects/") return "/assets/images/og/projects-og.jpg";
  if (pathname === "/cv/") return "/assets/images/og/cv-og.jpg";
  if (pathname === "/privacy/") return "/assets/images/og/privacy-og.jpg";
  return configuredOgUrl.pathname;
}

function imageAltForPage(pathname) {
  if (pathname === "/projects/") return "Selected web development projects by Sowrav Hasan";
  if (pathname === "/cv/") return "Sowrav Hasan's CV and web development profile";
  if (pathname === "/privacy/") return "Privacy note from Sowrav Hasan";
  return `${config.name}, ${config.headline}`;
}

const requiredAssets = [
  "assets/images/icon/favicon.ico",
  "assets/images/icon/favicon-16x16.png",
  "assets/images/icon/favicon-32x32.png",
  "assets/images/icon/favicon-48x48.png",
  "assets/images/icon/apple-touch-icon.png",
  "assets/images/icon/icon-192.png",
  "assets/images/icon/icon-512.png",
  "assets/images/icon/icon-maskable-192.png",
  "assets/images/icon/icon-maskable-512.png",
  "assets/images/headshot.jpg",
  "assets/images/headshot-450.avif",
  "assets/images/headshot-450.webp",
  "assets/images/headshot-900.avif",
  "assets/images/headshot-900.webp",
  "assets/images/dark theme images/headshot-glow-dark-portrait-450.avif",
  "assets/images/dark theme images/headshot-glow-dark-portrait-450.webp",
  "assets/images/dark theme images/headshot-glow-dark-portrait-900.avif",
  "assets/images/dark theme images/headshot-glow-dark-portrait-900.webp",
  "assets/images/og/og-image.jpg",
  "assets/images/og/projects-og.jpg",
  "assets/images/og/cv-og.jpg",
  "assets/images/og/privacy-og.jpg",
  "assets/images/social-preview-template/facebook.webp",
  "assets/images/social-preview-template/instagram.webp",
  "assets/images/social-preview-template/linkedin.webp",
  "assets/images/social-preview-template/x.webp",
  "site.webmanifest",
  "assets/fonts/inter-latin-variable.woff2", "assets/fonts/space-grotesk-latin-variable.woff2",
  ...projects.flatMap((project) => [600, 1200].flatMap((width) => [
    `${project.imageBase}-${width}.avif`,
    `${project.imageBase}-${width}.webp`,
    `${decodeURIComponent(project.darkImageBase.slice(1))}-${width}.avif`,
    `${decodeURIComponent(project.darkImageBase.slice(1))}-${width}.webp`
  ]))
];
for (const asset of requiredAssets) {
  try { await access(path.join(root, asset)); }
  catch { throw new Error(`Missing required site asset ${asset}.`); }
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const item of ["index.html", "404.html", "cv", "projects", "privacy", "assets", "site.webmanifest", "robots.txt", "_headers"]) {
  try { await cp(path.join(root, item), path.join(output, item), { recursive: true }); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
}

const homePath = path.join(output, "index.html");
let homeHtml = await readFile(homePath, "utf8");
homeHtml = homeHtml.replace("<!-- PROJECT_CARDS -->", renderProjectCards());
homeHtml = homeHtml.replace("<!-- SERVICE_CARDS -->", renderServiceCards());
homeHtml = homeHtml.replace("<!-- SKILL_GROUPS -->", renderSkillGroups());
homeHtml = homeHtml.replace("<!-- FAQ_ITEMS -->", renderFaqItems());
await writeFile(homePath, homeHtml);

const projectsPath = path.join(output, "projects", "index.html");
let projectsHtml = await readFile(projectsPath, "utf8");
projectsHtml = projectsHtml.replace("<!-- PROJECT_NAV -->", renderProjectNavigation(projects));
projectsHtml = projectsHtml.replace("<!-- PROJECT_SECTIONS -->", renderProjectSections(projects));
await writeFile(projectsPath, projectsHtml);

const seenTitles = new Set();
for (const file of await findHtml(output)) {
  const pathname = pagePath(file);
  const url = `${baseUrl}${pathname}`;
  let html = await readFile(file, "utf8");
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${escapeHtml(url)}">`);
  html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${escapeHtml(url)}">`);
  const imageUrl = `${baseUrl}${imageForPage(pathname)}`;
  html = html.replace(/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${escapeHtml(imageUrl)}">`);
  html = html.replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${escapeHtml(imageUrl)}">`);
  const imageAlt = escapeHtml(imageAltForPage(pathname));
  html = html.replace(/<meta\s+property=["']og:image:alt["'][^>]*>/i, `<meta property="og:image:alt" content="${imageAlt}">`);
  html = html.replace(/<meta\s+name=["']twitter:image:alt["'][^>]*>/i, `<meta name="twitter:image:alt" content="${imageAlt}">`);
  html = html.replace("</head>", `  <meta name="author" content="${escapeHtml(config.name)}">\n  <meta property="og:site_name" content="${escapeHtml(config.name)}">\n</head>`);
  if (config.searchConsoleVerification?.trim()) {
    html = html.replace(/<meta\s+name=["']google-site-verification["'][^>]*>/i,
      `<meta name="google-site-verification" content="${escapeHtml(config.searchConsoleVerification.trim())}">`);
  }
  const schema = JSON.stringify(getSchemas(pathname)).replaceAll("<", "\\u003c");
  html = html.replace(/<script type="application\/ld\+json" id="site-schema">[\s\S]*?<\/script>/i, `<script type="application/ld+json" id="site-schema">${schema}</script>`);
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "";
  const socialTitles = [
    html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i)?.[1],
    html.match(/<meta\s+name="twitter:title"\s+content="([^"]*)"/i)?.[1]
  ];
  const socialDescriptions = [
    html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i)?.[1],
    html.match(/<meta\s+name="twitter:description"\s+content="([^"]*)"/i)?.[1]
  ];
  if (title.length < 50 || title.length > 60) throw new Error(`${pathname} title must contain 50 to 60 characters; found ${title.length}.`);
  if (description.length < 140 || description.length > 160) throw new Error(`${pathname} meta description must contain 140 to 160 characters; found ${description.length}.`);
  if (socialTitles.some((socialTitle) => socialTitle !== title)) throw new Error(`${pathname} social titles must match its page title.`);
  if (socialDescriptions.some((socialDescription) => socialDescription !== description)) throw new Error(`${pathname} social descriptions must match its meta description.`);
  if (seenTitles.has(title)) throw new Error(`Duplicate page title: ${title}`);
  seenTitles.add(title);
  await writeFile(file, html);
}

const livePaths = ["/", "/projects/", "/cv/", "/privacy/"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${livePaths.map((pathname) => `  <url><loc>${baseUrl}${pathname}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(output, "sitemap.xml"), sitemap);
const robots = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`;
await writeFile(path.join(output, "robots.txt"), robots);
console.log(`Built ${livePaths.length} pages for ${baseUrl} in dist/.`);
