# Sowrav Hasan portfolio

A lightweight static portfolio built with semantic HTML, CSS, and small ES modules. There is no build step or runtime dependency.

## Run locally

Open the folder with a static server so ES modules and clean case-study routes work:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Edit the content

- Update projects, case-study text, services, skills, and starter notes in `assets/js/content.js`.
- Replace `[PLACEHOLDER]` values in `index.html`, `cv.html`, the AI demo content in `content.js`, and its case-study metadata.
- Set the matching real LinkedIn, GitHub, WhatsApp, and email links in `index.html` and `cv.html`.
- Replace the illustration SVGs in `assets/images/` with real project imagery and a portrait when available. Keep descriptive alt text and image dimensions in the markup.
- The two notes are starter templates. Review, edit, and add real publication dates before keeping them live.
- Add verified work history, project dates, and CV details before sharing the CV.

## Contact form

The form is configured for Netlify Forms (`data-netlify="true"` and the `contact` form name). Deploy the site to Netlify and confirm form detection in the Netlify dashboard.

For Formspree, set the form's `action` in `index.html` to the endpoint from your Formspree dashboard and remove the Netlify-specific `data-netlify` and `netlify-honeypot` attributes. Do not put private API keys in front-end code. The form reports a visible error if the configured host does not accept a submission.

## Analytics and privacy

Analytics are disabled by default. The consent banner stores the visitor's choice locally. After selecting a provider, add its public script URL only in the consent-accepted handler in `assets/js/site.js`. Do not add analytics before the consent gate.

## Deploy

### Netlify

1. Import this folder as a new site, or drag the folder into Netlify Drop.
2. Set the publish directory to the project root. No build command is needed.
3. Submit a test contact form and confirm it appears in the Netlify Forms dashboard.
4. Add your custom domain and enable HTTPS in domain settings.

### GitHub Pages

1. Push the files to a GitHub repository.
2. In repository settings, enable Pages from the branch and root folder.
3. Add a custom domain if desired and enable HTTPS.
4. GitHub Pages does not process Netlify Forms. Configure a hosted form provider before relying on the contact form there.

## Before launch

- Replace all placeholder email, social, WhatsApp, availability, CV, portrait, and AI-demo details.
- Replace `https://sowravhasan.com/` in canonical tags, sitemap, robots, social metadata, and structured data if the domain differs.
- Review every project description for accuracy and add screenshots only when you have permission to publish them.
- Configure and test a form provider.
- Add analytics only after configuring consent and privacy disclosures.
- Generate and test a raster social preview if your social platforms do not accept SVG Open Graph images.
- Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.

## Implementation notes

- Color tokens and responsive styles live in `assets/css/styles.css`.
- Projects, services, skills, case-study copy, and starter posts live in one data module: `assets/js/content.js`.
- Case studies use independent static HTML entry points under `work/` and share the case-study renderer.
- The site uses locally stored theme preference and respects the system preference before a manual choice.
- Test accessibility, keyboard use, responsive layouts, and mobile Lighthouse scores on the deployed site before launch.
