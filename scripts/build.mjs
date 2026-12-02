import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const config = JSON.parse(await readFile(path.join(root, "assets/site-config.json"), "utf8"));
const baseUrl = config.baseUrl.replace(/\/+$/, "");
const parsedBaseUrl = new URL(baseUrl);

if (parsedBaseUrl.protocol !== "https:" || parsedBaseUrl.origin !== baseUrl) {
  throw new Error("site-config.json baseUrl must be an HTTPS origin without a trailing path.");
}
const parsedImageUrl = new URL(config.ogImage, `${baseUrl}/`);
if (parsedImageUrl.origin !== baseUrl) {
  throw new Error("site-config.json ogImage must use the configured site origin.");
}
const imageUrl = parsedImageUrl.href;

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const item of ["index.html", "404.html", "cv.html", "assets", "work", "robots.txt", "sitemap.xml", "_headers"]) {
  try {
    await cp(path.join(root, item), path.join(output, item), { recursive: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

function pagePath(file) {
  const relative = path.relative(output, file).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

function replaceMeta(html, attribute, value, tag) {
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${value}["'][^>]*>`, "i");
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n</head>`);
}

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function replaceCanonical(html, url) {
  const tag = `<link rel="canonical" href="${url}">`;
  return /<link\s+rel=["']canonical["'][^>]*>/i.test(html)
    ? html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, tag)
    : html.replace("</head>", `  ${tag}\n</head>`);
}

function getSchemas(url) {
  const sameAs = ["linkedin", "github", "whatsapp"].map((key) => config.links?.[key]).filter((value) => {
    try { return ["https:", "http:"].includes(new URL(value).protocol); }
    catch { return false; }
  });
  const personId = `${baseUrl}/#person`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: config.name,
      url: `${baseUrl}/`,
      jobTitle: config.headline,
      description: config.description,
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      sameAs
    },
    { "@context": "https://schema.org", "@type": "WebSite", name: config.name, url: `${baseUrl}/` },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${config.name} | Web, AI & Automation`,
      url: `${baseUrl}/`,
      description: config.description,
      provider: { "@id": personId },
      areaServed: "Worldwide",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceLocation: { "@type": "Place", name: config.location }
      }
    }
  ];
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

for (const file of await findHtml(output)) {
  const url = `${baseUrl}${pagePath(file)}`;
  let html = await readFile(file, "utf8");
  html = replaceCanonical(html, url);
  html = replaceMeta(html, "property", "og:url", `<meta property="og:url" content="${url}">`);
  html = replaceMeta(html, "property", "og:image", `<meta property="og:image" content="${imageUrl}">`);
  html = replaceMeta(html, "property", "og:image:width", '<meta property="og:image:width" content="1200">');
  html = replaceMeta(html, "property", "og:image:height", '<meta property="og:image:height" content="630">');
  const imageAlt = escapeAttribute(`${config.name}, ${config.headline}`);
  html = replaceMeta(html, "property", "og:image:alt", `<meta property="og:image:alt" content="${imageAlt}">`);
  html = replaceMeta(html, "name", "twitter:image", `<meta name="twitter:image" content="${imageUrl}">`);
  html = replaceMeta(html, "name", "twitter:image:alt", `<meta name="twitter:image:alt" content="${imageAlt}">`);

  const preload = `<link rel="preload" href="/assets/fonts/inter-latin-variable.woff2" as="font" type="font/woff2" crossorigin>\n  <link rel="preload" href="/assets/fonts/space-grotesk-latin-variable.woff2" as="font" type="font/woff2" crossorigin>`;
  if (!html.includes('rel="preload" href="/assets/fonts/inter-latin-variable.woff2"')) {
    html = html.replace("</head>", `  ${preload}\n</head>`);
  }
  if (!html.includes('id="site-schema"')) {
    html = html.replace("</head>", '  <script type="application/ld+json" id="site-schema">[]</script>\n</head>');
  }
  if (!html.includes('src="/assets/js/seo.js"')) {
    html = html.replace("</head>", '  <script type="module" src="/assets/js/seo.js"></script>\n</head>');
  }
  html = html.replace(
    /<script type="application\/ld\+json" id="site-schema">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json" id="site-schema">${JSON.stringify(getSchemas(url)).replaceAll("<", "\\u003c")}</script>`
  );
  await writeFile(file, html);
}

for (const file of ["robots.txt", "sitemap.xml"]) {
  const target = path.join(output, file);
  const contents = (await readFile(target, "utf8")).replaceAll("{{SITE_URL}}", baseUrl);
  await writeFile(target, contents);
}

console.log(`Built static portfolio for ${baseUrl} in dist/.`);
