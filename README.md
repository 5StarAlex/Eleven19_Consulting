# Eleven19 Consulting Website

Production-ready two-page website for Eleven19 Consulting, LLC, built from the supplied approved homepage reference and development package.

## Stack

- Semantic HTML5, CSS3 and vanilla ES6 JavaScript
- Node.js Vercel Serverless Function at `/api/contact`
- Official Resend SDK for transactional email
- Vercel static hosting and serverless deployment
- Node's built-in test runner

## Structure

`index.html` contains Home & About. `services.html` contains capabilities, industries, engagement models, approach and the inquiry form. Styles are in `css/`, browser scripts in `js/`, the serverless endpoint in `api/`, reusable validation/email code in `lib/`, brand media in `assets/`, and automated tests in `tests/`.

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and keep `EMAIL_MODE=development`.
4. Run `npm run dev` to start Vercel's local runtime. Use the URL printed in the terminal.
5. Run `npm test` and `npm run check` before deployment.

`npm start` serves the static pages only. Use `npm run dev` when testing `/api/contact`.

## Email modes

Development mode validates the real payload and generates both templates, but sends no email. The browser explicitly reports that the result was simulated. This is not a live inquiry.

For production email:

1. Create a Resend account and verify a sending domain you control.
2. Create a Resend API key.
3. Set Vercel environment variables: `RESEND_API_KEY`, `CONTACT_EMAIL=contact@eleven19.info`, `FROM_EMAIL` to an authorized address on the verified domain, and `EMAIL_MODE=production`.
4. Redeploy and submit a controlled test inquiry.
5. Confirm both the internal notification and client acknowledgment arrive. The internal email uses the prospective client's address as Reply-To.

Never commit `.env`, `.env.local`, keys, or credentials. Production mode refuses delivery when required credentials are absent and never reports a failed delivery as successful.

## GitHub and Vercel deployment

Create an empty GitHub repository, initialize Git in this folder, commit the project, add the remote, and push. In Vercel choose **Add New Project**, import the repository, use the default Other framework preset, add environment variables, and deploy. No build command or output directory is required.

To connect `eleven19.info`, add it in Vercel Project Settings > Domains and apply only the DNS records Vercel displays through the Squarespace registrar. DNS was not changed by this project.

## Content updates

- Edit page copy in `index.html` and `services.html`.
- Replace photos in `assets/images/` while retaining filenames, aspect ratios and meaningful `alt` text, or update the relevant HTML paths.
- Replace the founder placeholder only with an approved portrait.
- Replace `assets/logos/eleven19-wordmark.webp` with the official high-resolution/vector wordmark when supplied.
- Update canonical URLs, Open Graph image and `sitemap.xml` if the production URL changes.
- Add approved LinkedIn and Instagram URLs before launch; placeholders are intentionally non-clickable.

## SEO, analytics and privacy

Both pages include unique titles, descriptions and canonical metadata. The homepage includes Organization/ProfessionalService JSON-LD. `robots.txt`, `sitemap.xml`, favicon assets and Open Graph metadata are included. Analytics is intentionally not installed; add an approved provider only after the owner provides credentials and confirms the privacy/cookie approach.

Approved privacy-policy text was not provided. The footer marks this as pending rather than inventing legal content. Obtain legal approval before public launch.

## Security notes

The API limits request size, field length and rate, validates and sanitizes all fields, rejects header injection, escapes HTML templates, uses a honeypot and minimum completion time, avoids logging submission contents, and returns generic delivery errors. The in-memory rate limiter is appropriate as a baseline but is per warm serverless instance. For higher-volume abuse protection, add a durable rate-limit store or Vercel WAF rule.

## Known source limitations and deviations

- No standalone professional photographs or approved founder portrait were present. The two approved illustrative images embedded in the homepage reference were extracted as individual assets and remain labeled illustrative. The founder-photo placeholder is preserved.
- The supplied logo PDF was rendered to a transparent-looking web image crop. Replace it with an official original SVG/high-resolution logo when available.
- Bodoni Moda and Montserrat are loaded from Google Fonts because no original font files were supplied.
- Founder LinkedIn, Instagram and privacy-policy URLs were not supplied and are not fabricated.
- The supplied professional metrics are explicitly attributed to the founder's collective experience and marked for final confirmation before publication.

## Troubleshooting

- A simulated result in production means `EMAIL_MODE` is not set to `production`.
- A 502 response usually means Resend credentials, sender verification or delivery failed. Check Vercel function logs without logging form payloads.
- A 422 response means validation failed; inspect the structured `errors` object in development.
- A 429 response means the submission limit was reached.
- If fonts are blocked, the site falls back to Georgia and Arial without losing functionality.
