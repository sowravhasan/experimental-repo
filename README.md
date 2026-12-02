# Sowrav Hasan portfolio

Static, accessible portfolio with a Cloudflare Pages Function for contact delivery. The build has no Node dependencies. Local fonts and the PNG social preview are included.

## Configure the site

Edit [`assets/site-config.json`](assets/site-config.json), the single public site configuration:

- `baseUrl`: current site origin. Use `https://sowravhasan.pages.dev` for the Pages subdomain or change to your custom HTTPS domain before building.
- `links.email`, `linkedin`, `github`, `whatsapp`, and `booking`: your real public contact destinations. Empty values are omitted from the page.
- `availability.status`, `availability.responseTime`, and `timezone`: keep these accurate. The response-time value is optional and is hidden when empty.
- `turnstileSiteKey`: public Turnstile site key. Keep the matching secret in a Cloudflare Pages secret, never in this file.
- `analytics.domain`: leave empty to keep analytics and its consent prompt disabled. Add the exact Plausible site domain to enable consent-gated analytics.
- `features.portrait` and `features.currentFocus`: keep disabled until you have a real image or text. `features.notes` stays false because no articles are published.
- `ogImage` and `accentColor`: used by the social image generator.

Edit project, service, FAQ, engagement, skill, and case-study copy in `assets/js/content.js`. The testimonials array stays hidden unless an item includes a real quote, name, role, and `permissionToPublish: true`.

The service timeline ranges are initial estimates. Confirm them against your actual working capacity before publishing.

## Contact delivery and spam protection

The form posts to `/api/contact`, handled by `functions/api/contact.js`. It requires Cloudflare Turnstile verification and sends plain-text email through Resend. The honeypot is an additional check. The form does not report success unless the email provider accepts the message.

1. Create a Turnstile widget for both your `pages.dev` hostname and custom domain. Set its public key in `assets/site-config.json`.
2. Verify a sender domain in Resend.
3. In Cloudflare Pages project settings, add these environment variables. Keep them as encrypted secrets where supported:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL` (must use the verified sender domain)
   - `TURNSTILE_SECRET_KEY`
4. Deploy, complete a real form submission, and confirm the message arrives. Test an invalid challenge and missing mail configuration too.
5. Add your email in site config so the direct email fallback is available.

For local Pages Function testing, copy `functions/.dev.vars.example` to `.dev.vars`, fill it with local test values, then run `npx wrangler pages dev dist`. Never commit `.dev.vars` or production keys.

## Build, test, and preview

```powershell
npm test
npm run generate:og
npm run build
```

`npm run build` writes the deployable static pages to `dist/`, resolves canonical and Open Graph URLs from `assets/site-config.json`, and writes Person, WebSite, and ProfessionalService JSON-LD into each page. `npm run generate:og` requires Python and Pillow; it generates the 1200 x 630 PNG from the config name, headline, and accent color.

To preview static files locally:

```powershell
python -m http.server 8000 --directory dist
```

The contact API requires a Cloudflare Pages runtime, not Python's static server.

## Deploy to Cloudflare Pages

1. Set the build command to `npm run build`.
2. Set the build output directory to `dist`.
3. Set the environment variables and Turnstile hostnames described above.
4. Add the custom domain in Cloudflare Pages. Update `baseUrl` in `assets/site-config.json`, regenerate the OG image, and rebuild before switching canonical URLs.
5. Run a production form test after deployment.

The `_headers` file sets browser security headers and allows the Turnstile and consented Plausible resources used by the site.

## Before launch

- Add your real email, LinkedIn, GitHub, and WhatsApp URLs in `assets/site-config.json`. Booking remains hidden unless configured.
- Confirm availability, timezone, response time, and the estimated service ranges.
- Add the Turnstile site key and Cloudflare secrets. Verify a real email delivery.
- Replace illustrative project covers with approved screenshots when available. They are labelled as illustrations and are not represented as delivered screenshots.
- Add a real portrait or current-focus text only if desired, then enable its feature flag.
- Keep Notes disabled until finished articles are ready. Keep testimonials empty until you have explicit permission to publish each complete quote.
- Verify canonical URLs and sitemap after the build. Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.
- Test Open Graph preview on LinkedIn and WhatsApp after deployment. Confirm the preview image is 1200 x 630.
- Run Lighthouse on mobile and check keyboard navigation and both color themes before launch.
