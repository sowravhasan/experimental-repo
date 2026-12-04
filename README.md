# Sowrav Hasan portfolio

A static portfolio for Cloudflare Pages. The build pre-renders project cards, the five full project details, page metadata, JSON-LD, and the sitemap. The site uses small vanilla JavaScript modules for filters, theme selection, contact behavior, scrollspy, and accessible interactions.

## Edit the site

- **Identity, links, location, availability, SEO image paths, analytics, and verification:** `assets/site-config.json`
- **Projects, services, skills, and FAQ copy:** `assets/js/content.js`
- **Page layout:** `index.html`, `projects/index.html`, `cv/index.html`, and `privacy/index.html`
- **Brand mark and favicon:** `assets/images/logo-mark.svg` and `assets/images/favicon.svg`. The root `favicon.svg` mirrors the updated favicon mark.

Keep optional links empty to hide them. Set `availability.responseTime` to the response window you can meet. Set `searchConsoleVerification` to the value Google provides, or leave it empty to omit the verification tag. Keep the analytics domain empty to leave analytics and its consent prompt disabled.
Replace the `features.currentFocus.text` confirmation marker when you know what you want to say. The About portrait is enabled from `assets/images/headshot.png`; set `features.portrait.enabled` to `false` to hide it.

### Site configuration

Set `baseUrl` to the public HTTPS origin before building. It currently uses `https://sowravhasan.pages.dev`; when moving to a custom domain, change this value to the custom origin and rebuild. The build uses it for canonical and social URLs, JSON-LD, `robots.txt`, and `sitemap.xml`. Keep it as an origin only, without a trailing slash or path.

The same JSON config contains the public name, headline, description, location, timezone, availability status and response time; contact and social links; portrait, current-focus and notes visibility; Turnstile site key; Search Console verification value; optional Plausible domain; OG image path; and accent color. Empty optional link values hide their links. Do not put secret keys in this file.

Project image originals live in `assets/images/projects/`. The build uses AVIF and WebP files at 600px and 1200px widths when available, with each original PNG as a fallback. Re-run the asset generator after replacing an original.

## Brand note

- **Light palette:** paper `#FAFAF9`, ink `#0B0B0C`, muted text `#555752`, emerald `#16845B`.
- **Dark palette:** paper `#0B0B0C`, raised surface `#1C1E1C`, text `#FAFAF9`, emerald `#47BC8A`.
- **Typography:** Space Grotesk for headings and wordmark, Inter for body text. Body text is 16px, small labels are 11px to 14px, section headings scale from about 38px to 70px, and the hero headline scales to about 109px on wide screens.
- **Spacing:** use the 8px base rhythm. Common steps are 8, 16, 24, 32, 48, 64, and 96px.
- **Logo clear space:** leave at least one quarter of the mark width clear on every side. Keep the mark and wordmark at their original proportions.
- **Do:** use the one-color emerald mark on light or dark neutral fields; keep it crisp and give it room.
- **Do not:** add gradients, shadows, outlines, extra colors, or distort the mark. Do not place it on a busy image.

`assets/images/logo-wordmark.svg` uses Space Grotesk as its preferred font. The website wordmark uses the same local font in HTML.

## Generate assets, build, and test

The asset generator requires Python and Pillow with WebP and AVIF support. Run:

```powershell
npm run generate:assets
npm test
npm run build
```

The generator creates:

- SVG brand mark and source favicon are kept in the repository.
- `favicon.ico`, `apple-touch-icon.png`, 192px and 512px PWA icons.
- 1200x630 OG images for the site, Projects, and CV pages.
- 1500x500 LinkedIn and 1080x1080 Instagram templates.
- 600px and 1200px AVIF and WebP versions of each project image.

The build writes the Cloudflare Pages output to `dist/`. To preview static pages locally:

```powershell
python -m http.server 8000 --directory dist
```

The contact API requires the Cloudflare Pages runtime. A local static server cannot exercise the Function.

## Contact form and Cloudflare Pages

The form submits to `/api/contact`, handled by `functions/api/contact.js`. With a valid Turnstile site key and the required Cloudflare secrets, the Function validates the challenge and sends the enquiry through Resend. If Turnstile is not configured, submitting the form opens a prefilled email as a fallback. The page also shows direct email and WhatsApp links.

The form collects the project type, budget range, and desired start timeframe. Keep the form options in `index.html` aligned with the allowlists in `functions/api/contact.js`; the submitted budget and timeframe are included in the email notification.

1. Create a Cloudflare Turnstile widget for the deployed hostname and set its public key in `assets/site-config.json`.
2. Verify a sender domain in Resend.
3. Add these values to Cloudflare Pages settings as secrets:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL` using the verified sender domain
   - `TURNSTILE_SECRET_KEY`
4. Deploy and test a successful message, a failed/expired challenge, and the email fallback.
5. To test locally, copy `functions/.dev.vars.example` to `.dev.vars`, use test credentials, and run `npx wrangler pages dev dist`. Never commit `.dev.vars` or production keys.

Cloudflare Pages settings:

- Build command: `npm run build`
- Build output directory: `dist`
- Set the Function secrets above, then test the live form after deployment.

The `_headers` file sets security policy and cache headers. The CSP allows only the local site, Turnstile, and optional consented Plausible resources.

## Search and launch checklist

- [ ] Confirm every `[CONFIRM]` item listed below and replace it in project/FAQ/config copy.
- [ ] Set the exact Search Console verification value in `assets/site-config.json`.
- [ ] Deploy and submit `<baseUrl>/sitemap.xml` in Google Search Console, using the exact origin configured in `assets/site-config.json`.
- [ ] Check the Home, Projects, and CV OG cards in LinkedIn, WhatsApp, and Facebook preview tools.
- [ ] Test the contact form and its direct-email fallback.
- [ ] Test general and project-specific WhatsApp links on a phone.
- [ ] Test at 320, 375, 768, 1024, 1440, and 1920 CSS pixels in light and dark themes.
- [ ] Run Lighthouse on mobile for Home, Projects, and CV. The target is 95+ for Performance, Accessibility, Best Practices, and SEO. Record the actual report after deployment; no Lighthouse result is claimed here.
- [ ] Keyboard-test the mobile navigation, project image lightbox, FAQ, form, theme switch, and skip link. Check reduced-motion behavior.

### Items to confirm before launch

1. Availability response window: `availability.responseTime` currently reads `[CONFIRM] hours`.
2. American Green Solutions role: `[CONFIRM: design, development, SEO, content]`.
3. American Green Solutions stack: `[CONFIRM]`.
4. Libsys Inc role: `[CONFIRM]`.
5. Libsys Inc specific technologies: `[CONFIRM: specific technologies]`.
6. BD Bill Calculator JavaScript stack item: `[CONFIRM]`.
7. BD CGPA Calculator stack: `[CONFIRM]`.
8. Health Calculator Pro stack: `[CONFIRM]`.
9. FAQ answer: `[CONFIRM: describe how you scope and price work.]`
10. FAQ answer: `[CONFIRM: share a typical timeline or explain how you estimate one.]`
11. FAQ answer: `[CONFIRM: name your preferred communication channels and response pattern.]`
12. FAQ answer: `[CONFIRM: explain your revision process.]`
13. FAQ answer: `[CONFIRM: describe available post-launch support.]`
14. About section: `[CONFIRM: what are you currently working toward?]`

Project result rows are omitted until real outcomes are supplied. No client metrics or outcomes have been added.

## Cross-site consistency checklist

Report only. This portfolio update does not edit the five separate project websites.

- Replace references to `sowravhasan.github.io` and `sowravhasan.vercel.app` with `https://sowravhasan.pages.dev/`.
- Use LinkedIn `https://www.linkedin.com/in/sowrav-hasan/`.
- Use Instagram `https://www.instagram.com/sowravhasan.dev/`.
- Use email `sowravhasan101@gmail.com`.
- Use WhatsApp `https://wa.me/8801322950072`.
- Replace fixed footer years, including 2025 and 2026, with the current year generated automatically. The current year is 2026.

## Audit of the starting portfolio

- **Critical:** the old homepage and CV still presented Big City Diner and Projective Group as portfolio work, the sitemap linked to retired `/work/` routes, and the site lacked the requested five detailed project sections. Replaced that work with the five supplied projects and the `/projects/` page.
- **Important:** identity links were blank, the WhatsApp and Instagram destinations were missing, the contact form could not be used without a configured Turnstile key and had no functional email-compose fallback, and the availability text was not a live local clock. Centralized identity data and added the fallback and live time display.
- **Important:** the previous CV used `/cv.html`, the project details lived on multiple stale URLs, and page-specific Project and CV social images were absent. Added clean `/cv/`, `/projects/`, and `/privacy/` pages with page metadata and generated social images.
- **Nice to have:** the existing neutral theme, typography, and accessible base styles were a good start. Added a consistent geometric identity, animated flow illustration, tech marquee, project filtering, scroll progress, focus-trapped mobile menu, scrollspy, reduced-motion handling, and keyboard-accessible image preview.
