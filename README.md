# Houston Cleaning Pro — Demo Website

A responsive, polished static website template for a Houston-area cleaning business. Built with HTML, CSS and vanilla JavaScript; no build step or paid framework required.

## Included
- Responsive navigation and mobile layout
- Service cards and call-to-action sections
- Interactive illustrative estimate calculator
- Validated inquiry form with browser-local demo storage
- Pre-filled email handoff for testing
- Basic SEO metadata and security headers
- Cloudflare Pages deployment instructions

## Important before showing this to a real business
This is a **demo template**, not an operating cleaning company. It uses fictional brand copy and sample testimonials. Replace the brand name, service area, imagery, contact information and all sample reviews. Do not present sample testimonials as real customer reviews.

The inquiry form is intentionally demo-only: it stores requests in the visitor's browser `localStorage` and opens a pre-filled email draft. It does **not** securely transmit or centrally store leads. Before production, connect a real form backend/CRM or a serverless endpoint, configure the correct business email, add privacy/terms notices, and test delivery. The displayed price range is illustrative and must be calibrated by the business.

## Preview locally
Open `index.html` in a browser. Internet access is required for Google Fonts and the Unsplash images. The page still works without them, using fallback fonts.

## Deploy on Cloudflare Pages (free static hosting)
1. Create a new GitHub repository, for example `houston-cleaning-pro-demo`.
2. Upload **all files and folders inside this ZIP** to the repository root. `index.html` must be at the root, not inside an extra nested folder.
3. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
4. Select the repository and authorize access if prompted.
5. Set:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: leave blank
   - Build output directory: `/` (or `.` if the dashboard requires a relative directory)
6. Click **Save and Deploy**. Cloudflare will provide a `*.pages.dev` address.
7. Test the site on a phone and desktop.

## Change the demo email
In `script.js`, replace `REPLACE-WITH-BUSINESS-EMAIL@example.com` with the real business email address. This only creates an email draft in the visitor's email app; it does not send automatically.

## Before production launch checklist
- [ ] Get permission to use the business name, logo and photos.
- [ ] Replace all sample testimonials with verified reviews or remove the section.
- [ ] Confirm service area, service descriptions and prices with the owner.
- [ ] Replace the demo email placeholder.
- [ ] Connect a secure form service/backend and test actual lead delivery.
- [ ] Add the business's real phone, address (if public), hours and social links.
- [ ] Add a privacy policy and any legally required disclosures.
- [ ] Confirm image licensing and optimize images for performance.
- [ ] Test keyboard navigation, forms, links and mobile layout.
- [ ] Set up analytics only with the owner's consent and appropriate privacy notice.

## Project structure
```
.
├── index.html
├── styles.css
├── script.js
├── _headers
└── README.md
```
