import { access, cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects, services, skillGroups, faqs } from "../assets/js/content.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const config = JSON.parse(await readFile(path.join(root, "assets/site-config.json"), "utf8"));
const baseUrl = config.baseUrl.replace(/\/+$/, "");
const parsedBaseUrl = new URL(baseUrl);

if (parsedBaseUrl.protocol !== "https:" || parsedBaseUrl.origin !== baseUrl) {
  throw new Error("site-config.json baseUrl must be an HTTPS origin without a trailing path.");
}
const configuredOgUrl = new URL(config.ogImage || "/assets/images/og-image.png", `${baseUrl}/`);
if (configuredOgUrl.origin !== baseUrl) {
  throw new Error("site-config.json ogImage must use the configured site origin.");
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("'", "&#39;");
}

function projectPicture(project, loading = "lazy") {
  return `<picture>
    <source type="image/avif" srcset="${project.imageBase}-600.avif 600w, ${project.imageBase}-1200.avif 1200w" sizes="(max-width: 760px) 100vw, 75vw">
    <source type="image/webp" srcset="${project.imageBase}-600.webp 600w, ${project.imageBase}-1200.webp 1200w" sizes="(max-width: 760px) 100vw, 75vw">
    <img src="${project.image}" width="1200" height="750" loading="${loading}" decoding="async" alt="${escapeHtml(project.alt)}">
  </picture>`;
}

function renderProjectCards() {
  return projects.map((project) => `
    <article class="project-card reveal">
      <a class="project-image-link" href="/projects/#${project.slug}" aria-label="View project details: ${escapeHtml(project.title)}">
        ${projectPicture(project)}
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
      <a class="text-link" href="#contact" data-whatsapp-service="${escapeHtml(service.title)}">Discuss this <span aria-hidden="true">↗</span></a>
    </article>`).join("");
}

function renderSkillGroups() {
  return skillGroups.map((group) => `
    <div class="skill-group reveal">
      <h3>${escapeHtml(group.title)}</h3>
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

function renderProjectNavigation() {
  return `<ul>${projects.map((project, index) => `<li><a href="#${project.slug}"><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(project.title)}</a></li>`).join("")}</ul>`;
}

function renderProjectSections() {
  return projects.map((project, index) => {
    const previous = projects[index - 1];
    const next = projects[index + 1];
    const whatItDoes = project.whatItDoes.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const result = project.result ? `<div class="project-fact"><h3>Result</h3><p>${escapeHtml(project.result)}</p></div>` : "";
    return `
      <section class="project-detail reveal" id="${project.slug}" data-project-section aria-labelledby="${project.slug}-title">
        <p class="eyebrow">${escapeHtml(project.categoryLabel)} · ${String(index + 1).padStart(2, "0")} of ${String(projects.length).padStart(2, "0")}</p>
        <h2 id="${project.slug}-title">${escapeHtml(project.title)}</h2>
        <p class="project-detail-intro">${escapeHtml(project.cardLine)}</p>
        <ul class="tag-list project-detail-tags" aria-label="Project categories">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
        <div class="project-detail-visit"><a class="button button-dark" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">View live project <span aria-hidden="true">↗</span></a></div>
        <button class="project-lightbox" type="button" data-lightbox aria-label="Enlarge image: ${escapeHtml(project.title)}">
          ${projectPicture(project)}
          <span>Enlarge image <span aria-hidden="true">↗</span></span>
        </button>
        <div class="project-detail-copy">
          <div class="project-fact"><h3>Overview</h3><p>${escapeHtml(project.overview)}</p></div>
          <div class="project-fact"><h3>Project goal</h3><p>${escapeHtml(project.projectGoal)}</p></div>
          <div class="project-fact"><h3>Who it serves</h3><p>${escapeHtml(project.targetAudience)}</p></div>
          <div class="project-fact"><h3>Visitor journey</h3><p>${escapeHtml(project.visitorJourney)}</p></div>
          <div class="project-fact"><h3>Delivery focus</h3><p>${escapeHtml(project.deliveryFocus)}</p></div>
          <div class="project-fact"><h3>What visitors can do</h3><ul>${whatItDoes}</ul></div>
          <div class="project-fact"><h3>My role</h3><p>${escapeHtml(project.role)}</p></div>
          ${result}
          <div class="project-actions">
            <a class="button button-outline" data-whatsapp-project="${escapeHtml(project.title)}" href="#contact">Discuss a similar project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <nav class="project-neighbors" aria-label="Project navigation">
          ${previous ? `<a href="#${previous.slug}"><span>Previous project</span>${escapeHtml(previous.title)}</a>` : "<span></span>"}
          ${next ? `<a href="#${next.slug}"><span>Next project</span>${escapeHtml(next.title)}</a>` : ""}
        </nav>
      </section>`;
  }).join("\n");
}

const personId = `${baseUrl}/#person`;
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: config.name,
  jobTitle: config.headline,
  url: `${baseUrl}/`,
  image: `${baseUrl}${config.ogImage || "/assets/images/og-image.png"}`,
  description: config.description,
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  sameAs: [config.links?.linkedin, config.links?.instagram].filter(Boolean),
  knowsAbout: ["Responsive web development", "WordPress development", "Web applications", "JavaScript", "TypeScript", "AI feature integration", "Workflow automation", "Analytics and SEO"]
};
const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: config.name, url: `${baseUrl}/` };

function getSchemas(pathname) {
  const schemas = [personSchema, websiteSchema];
  if (pathname === "/" || pathname === "/cv/" || pathname === "/projects/") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${baseUrl}${pathname}`,
      mainEntity: { "@id": personId }
    });
  }
  if (pathname === "/projects/") {
    const crumbs = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects/` }
      ]
    };
    const works = projects.map((project) => ({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.overview,
      url: `${baseUrl}/projects/#${project.slug}`,
      image: `${baseUrl}${project.image}`,
      sameAs: project.liveUrl,
      keywords: project.tags.join(", "),
      author: { "@id": personId }
    }));
    return [...schemas, crumbs, ...works];
  }
  if (pathname === "/privacy/" || pathname === "/404.html") {
    schemas.push({ "@context": "https://schema.org", "@type": "WebPage", url: `${baseUrl}${pathname}` });
  }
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
  if (pathname === "/projects/") return "/assets/images/projects-og.png";
  if (pathname === "/cv/") return "/assets/images/cv-og.png";
  return configuredOgUrl.pathname;
}

const requiredAssets = [
  "favicon.svg", "favicon.ico", "site.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png",
  "assets/images/og-image.png", "assets/images/projects-og.png", "assets/images/cv-og.png",
  "assets/fonts/inter-latin-variable.woff2", "assets/fonts/space-grotesk-latin-variable.woff2",
  ...projects.flatMap((project) => [600, 1200].flatMap((width) => [
    `${project.imageBase}-${width}.avif`,
    `${project.imageBase}-${width}.webp`
  ]))
];
for (const asset of requiredAssets) {
  try { await access(path.join(root, asset)); }
  catch { throw new Error(`Missing generated asset ${asset}. Run npm run generate:assets before building.`); }
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const item of ["index.html", "404.html", "cv", "projects", "privacy", "assets", "favicon.svg", "favicon.ico", "site.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "robots.txt", "_headers"]) {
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
projectsHtml = projectsHtml.replace("<!-- PROJECT_NAV -->", renderProjectNavigation());
projectsHtml = projectsHtml.replace("<!-- PROJECT_SECTIONS -->", renderProjectSections());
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
  const imageAlt = escapeHtml(`${config.name}, ${config.headline}`);
  html = html.replace(/<meta\s+property=["']og:image:alt["'][^>]*>/i, `<meta property="og:image:alt" content="${imageAlt}">`);
  html = html.replace(/<meta\s+name=["']twitter:image:alt["'][^>]*>/i, `<meta name="twitter:image:alt" content="${imageAlt}">`);
  html = html.replace(/<meta\s+name=["']google-site-verification["'][^>]*>/i, config.searchConsoleVerification
    ? `<meta name="google-site-verification" content="${escapeHtml(config.searchConsoleVerification)}">`
    : "");
  const schema = JSON.stringify(getSchemas(pathname)).replaceAll("<", "\\u003c");
  html = html.replace(/<script type="application\/ld\+json" id="site-schema">[\s\S]*?<\/script>/i, `<script type="application/ld+json" id="site-schema">${schema}</script>`);
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "";
  if (title.length < 50 || title.length > 60) throw new Error(`${pathname} title must contain 50 to 60 characters; found ${title.length}.`);
  if (description.length < 140 || description.length > 160) throw new Error(`${pathname} meta description must contain 140 to 160 characters; found ${description.length}.`);
  if (seenTitles.has(title)) throw new Error(`Duplicate page title: ${title}`);
  seenTitles.add(title);
  await writeFile(file, html);
}

const livePaths = ["/", "/projects/", "/cv/", "/privacy/"];
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${livePaths.map((pathname) => `  <url><loc>${baseUrl}${pathname}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(output, "sitemap.xml"), sitemap);
const robots = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`;
await writeFile(path.join(output, "robots.txt"), robots);
console.log(`Built ${livePaths.length} pages for ${baseUrl} in dist/.`);
